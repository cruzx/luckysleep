import UIKit
import WebKit
import Network
import SwiftUI
import AVFoundation
import MediaPlayer
// Serve artwork directly from the signed bundle, independent of the game's HTTP listener.
private final class BundleArt: NSObject, WKURLSchemeHandler {
    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, url.host == "art",
              ["webp","png","jpg"].contains(url.pathExtension),
              let path = Bundle.main.url(forResource:url.lastPathComponent,withExtension:nil,subdirectory:"Web/art"),
              let data = try? Data(contentsOf:path,options:.mappedIfSafe) else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        let mime = url.pathExtension == "jpg" ? "jpeg" : url.pathExtension
        task.didReceive(URLResponse(url:url,mimeType:"image/"+mime,expectedContentLength:data.count,textEncodingName:nil))
        task.didReceive(data)
        task.didFinish()
    }
}
@main
class App: UIResponder, UIApplicationDelegate {
 func application(_ application:UIApplication,configurationForConnecting session:UISceneSession,options:UIScene.ConnectionOptions)->UISceneConfiguration{
  let config=UISceneConfiguration(name:nil,sessionRole:session.role)
  config.delegateClass=Scene.self
  return config
 }
}
class Scene:UIResponder,UIWindowSceneDelegate {
 var window:UIWindow?
 var server:NWListener?
 func scene(_ scene:UIScene,willConnectTo session:UISceneSession,options:UIScene.ConnectionOptions){
  let w=UIWindow(windowScene:scene as! UIWindowScene)
  window=w
  w.overrideUserInterfaceStyle = .dark
  let vc=UIViewController()
  w.rootViewController=vc
  let config=WKWebViewConfiguration()
  config.setURLSchemeHandler(BundleArt(),forURLScheme:"toyimage")
  let language = Bundle.main.preferredLocalizations.first?.hasPrefix("zh") == true ? "zh" : "en"
  config.userContentController.addUserScript(WKUserScript(source:"window.bundleArt = true; window.appLanguage = '\(language)'",injectionTime:.atDocumentStart,forMainFrameOnly:true))
  let controls = NativeControls()
  config.userContentController.add(controls, name:"nativeControls")
  config.userContentController.addUserScript(WKUserScript(source: controls.bridge, injectionTime:.atDocumentEnd, forMainFrameOnly:true))
  let touch=SoundTouch()
  touch.prepare()
  config.userContentController.add(touch,name:"soundTouch")
  config.allowsInlineMediaPlayback=true
  config.mediaTypesRequiringUserActionForPlayback=[]
  let web=WKWebView(frame:w.bounds,configuration:config)
  web.isOpaque = false
  web.backgroundColor = UIColor(red: 20/255, green: 27/255, blue: 50/255, alpha: 1)
  web.scrollView.contentInsetAdjustmentBehavior = .never
  web.scrollView.bounces=false
  vc.view=web
  controls.attach(web)
  w.makeKeyAndVisible()
  let params=NWParameters.tcp
  params.requiredLocalEndpoint = .hostPort(host:"127.0.0.1",port:18932)
  let listener=try! NWListener(using:params)
  server=listener
  listener.stateUpdateHandler={state in
   if case .ready=state {DispatchQueue.main.async{
    var address = "http://127.0.0.1:18932/game.html"
    #if targetEnvironment(simulator)
    let args = ProcessInfo.processInfo.arguments
    if let mode = args.first(where: { $0.hasPrefix("-fixture") }), let id = mode.last?.wholeNumberValue {
        let key = UUID().uuidString.replacingOccurrences(of:"-",with:"").prefix(16).lowercased()
        address += "?run="+key
        let jelly = id == 4 || id == 6
        let seed = "localStorage.setItem('toy.v1.run.\(key)',JSON.stringify({firstLap:\(id>=5),mode:\(id == 7 ? 4 : id == 8 ? 5 : jelly ? 1 : 3),wind:{wins:\(id==5 ? 5 : id==6 ? 1 : 48)},garden:\(id>=5 ? 0 : id),seen:48}))"
        web.configuration.userContentController.addUserScript(WKUserScript(source:seed,injectionTime:.atDocumentStart,forMainFrameOnly:true))
    }
    #endif
    web.load(URLRequest(url:URL(string:address)!))
   }}
  }
  let queue=DispatchQueue(label:"Toy")
  listener.newConnectionHandler={ c in
   c.start(queue:queue)
   // TCP can split even a short request line across multiple reads.
   func receiveHeader(_ pending: Data) {
   c.receive(minimumIncompleteLength:1,maximumLength:65536){ bytes,_,complete,error in
    guard error == nil, let bytes, !bytes.isEmpty else { c.cancel(); return }
    let request = pending + bytes
    guard request.count <= 65536 else { c.cancel(); return }
    guard request.range(of: Data("\r\n\r\n".utf8)) != nil else {
     if complete { c.cancel() } else { receiveHeader(request) }
     return
    }
    let fields=String(decoding:request,as:UTF8.self).split(separator:" ")
    guard fields.count>1,let path=URLComponents(string:String(fields[1]))?.path,!path.contains("..") else {c.cancel();return}
    let file=Bundle.main.bundleURL.appendingPathComponent("Web").appendingPathComponent(path)
    let data=try? Data(contentsOf:file)
    let mime=["html":"text/html; charset=utf-8","js":"application/javascript","webp":"image/webp","png":"image/png","woff2":"font/woff2","mp4":"video/mp4","jpg":"image/jpeg"][file.pathExtension] ?? "application/octet-stream"
    let status=data == nil ? "404 Not Found":"200 OK"
    let header="HTTP/1.1 \(status)\r\nContent-Type: \(mime)\r\nContent-Length: \(data?.count ?? 0)\r\nConnection: close\r\n\r\n"
    c.send(content:Data(header.utf8)+(data ?? Data()),contentContext:.finalMessage,isComplete:true,completion:.contentProcessed{_ in c.cancel()})
   }
   }
   receiveHeader(Data())
  }
  listener.start(queue:queue)

 }
}

import CoreHaptics

private final class NatureAudio: NSObject, ObservableObject {
    @Published private(set) var active = Set<Int>()
    @Published var playing = false
    @Published var failed = false
    @Published var volume: Float = 0.32 { didSet { balance() } }
    private var players = [Int:AVAudioPlayer]()
    private var interruptedPlaying = false
    var changed: (() -> Void)?
    var expired: (() -> Void)?
    private var deadline: Date?
    private var timer: Timer?
    private var commands: [(MPRemoteCommand,Any)] = []
    var chinese = true
    var endTime: Double { (deadline?.timeIntervalSince1970 ?? 0)*1000 }
    func setTimer(_ minutes:Int) {
        guard minutes == 0 || (10...320).contains(minutes) else { return }
        timer?.invalidate()
        deadline = nil
        if minutes > 0 {
            var seconds = Double(minutes)*60
            #if targetEnvironment(simulator)
            if ProcessInfo.processInfo.arguments.contains("-expireTest") { seconds = 8 }
            #endif
            let end = Date().addingTimeInterval(seconds)
            deadline = end
            let task = Timer(fire:end,interval:0,repeats:false) { [weak self] _ in self?.checkTime() }
            timer = task
            RunLoop.main.add(task,forMode:.common)
        }
        changed?()
    }
    @objc func checkTime() {
        guard let deadline, deadline <= Date() else { return }
        self.deadline = nil
        timer?.invalidate()
        clear()
        expired?()
    }
    deinit {
        timer?.invalidate()
        for (command,target) in commands { command.removeTarget(target) }
    }
    private func enableRemote() {
        guard commands.isEmpty else { return }
        let center = MPRemoteCommandCenter.shared()
        for (command,action) in [(center.playCommand,1),(center.pauseCommand,0),(center.togglePlayPauseCommand,2)] {
            let target = command.addTarget { [weak self] _ in
                DispatchQueue.main.async {
                    guard let self else { return }
                    self.checkTime()
                    guard !self.active.isEmpty else { return }
                    self.interruptedPlaying = false
                    if action == 0 || (action == 2 && self.playing) { self.pause() }
                    else { self.resume() }
                    self.changed?()
                }
                return .success
            }
            commands.append((command,target))
        }
    }
    private func publish() {
        let info = MPNowPlayingInfoCenter.default()
        if active.isEmpty {
            guard !commands.isEmpty else { return }
            for (command,target) in commands { command.removeTarget(target) }
            commands.removeAll()
            info.nowPlayingInfo = nil
            return
        }
        enableRemote()
        let names = chinese ? ["小雨","大雨","河流","雷声","白噪音"] : ["Drizzle","Rain","River","Thunder","White noise"]
        info.nowPlayingInfo = [MPMediaItemPropertyTitle:active.sorted().map { names[$0] }.joined(separator:" · "),
            MPMediaItemPropertyArtist:chinese ? "niie解压" : "niie",MPNowPlayingInfoPropertyIsLiveStream:true,
            MPNowPlayingInfoPropertyPlaybackRate:playing ? 1.0 : 0.0]
    }
    override init() {
        super.init()
        NotificationCenter.default.addObserver(self,selector:#selector(checkTime),name:UIApplication.didBecomeActiveNotification,object:nil)
        NotificationCenter.default.addObserver(self,selector:#selector(interrupted(_:)),name:AVAudioSession.interruptionNotification,object:nil)
    }
    private func balance() {
        let gain = volume / sqrt(Float(max(1,active.count)))
        for (id,player) in players {
            player.setVolume(active.contains(id) ? gain : 0,fadeDuration:0.2)
        }
    }
    func switchSound(_ index:Int) {
        checkTime()
        defer { publish() }
        failed = false
        if active.remove(index) != nil {
            balance()
            DispatchQueue.main.asyncAfter(deadline:.now()+0.23) { [weak self] in
                guard let self, !self.active.contains(index) else { return }
                self.players[index]?.pause()
            }
            if active.isEmpty { playing = false }
            return
        }
        let file = ["rain.mp3","rain_yard.m4a","river.wav","thunder.m4a","white.wav"][index]
        do {
            if players[index] == nil {
                guard let url = Bundle.main.url(forResource:file,withExtension:nil,subdirectory:"Web/Sounds") else { throw CocoaError(.fileNoSuchFile) }
                let p = try AVAudioPlayer(contentsOf:url)
                p.numberOfLoops = -1
                players[index] = p
            }
            active.insert(index)
            resume()
        } catch { failed = true }
    }
    func resume() {
        checkTime()
        guard !active.isEmpty else { return }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback,mode:.default)
            try session.setActive(true)
        } catch { failed = true; return }
        failed = false
        for id in active.sorted() {
            guard let p = players[id], !p.isPlaying else { continue }
            p.volume = 0
            if !p.play() { active.remove(id); failed = true }
        }
        playing = !active.isEmpty
        balance()
        publish()
    }
    func clear() { active.removeAll(); pause(); interruptedPlaying = false; failed = false }
    @objc private func interrupted(_ note: Notification) {
        if let kind = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
           kind == AVAudioSession.InterruptionType.ended.rawValue {
            let flags = note.userInfo?[AVAudioSessionInterruptionOptionKey] as? UInt ?? 0
            if interruptedPlaying && flags & AVAudioSession.InterruptionOptions.shouldResume.rawValue != 0 { resume() }
            interruptedPlaying = false
        } else { interruptedPlaying = playing; pause() }
        changed?()
    }
    func pause() { players.values.forEach { $0.pause() }; playing = false; publish() }
}

private final class NativeControls: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
    private let garden = NatureAudio()
    private weak var web: WKWebView?
    func attach(_ web: WKWebView) {
        self.web = web
        garden.changed = { [weak self] in self?.syncAudio() }
        garden.expired = { [weak self] in self?.syncAudio(stop:true) }
        web.navigationDelegate = self
    }
    private func syncAudio(stop:Bool = false) {
        web?.callAsyncJavaScript("window.sleepState?.(end,stop);window.showGardenMix?.(ids,failed)",arguments:[
            "ids":garden.playing ? Array(garden.active) : [],"failed":garden.failed,
            "end":garden.endTime,"stop":stop],in:nil,in:.page,completionHandler:nil)
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.reload() }
    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        garden.pause()
        garden.clear()
    }
    private func artwork(_ file: String) -> URL? {
        guard !file.contains("/"), ["webp","png","jpg"].contains((file as NSString).pathExtension) else { return nil }
        return Bundle.main.url(forResource:file, withExtension:nil, subdirectory:"Web/art")
    }
    private struct Snapshot: Decodable {
        let tray: [CGFloat]
    }
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.host == "127.0.0.1",
              let web else { return }
        if let command = message.body as? [String:Int], let minutes = command["sleepMinutes"] {
            garden.chinese = command["cn"] == 1
            if minutes == -1 { garden.checkTime(); syncAudio() }
            else { garden.setTimer(minutes) }
            return
        }
        if let command = message.body as? [String:Int], let id = command["gardenSound"] {
            if !garden.playing && garden.active.contains(id) { garden.resume(); syncAudio(); return }
            if id == -1 { garden.clear() }
            else if id == -2 { garden.volume = Float(min(100,max(0,command["volume"] ?? 32))) / 100 }
            else if (0..<5).contains(id) { garden.switchSound(id) }
            web.callAsyncJavaScript("window.showGardenMix(ids,failed)",arguments:["ids":Array(garden.active),"failed":garden.failed],in:nil,in:.page,completionHandler:nil)
            return
        }
        if let file = message.body as? String, let url = artwork(file) {
            DispatchQueue.global(qos:.utility).async { [weak web] in
                guard let data = try? Data(contentsOf:url) else { return }
                let src = "data:image/" + (url.pathExtension == "jpg" ? "jpeg" : url.pathExtension) + ";base64," + data.base64EncodedString()
                DispatchQueue.main.async {
                    web?.callAsyncJavaScript("window.restoreArtwork(file,src)",arguments:["file":file,"src":src],in:nil,in:.page,completionHandler:nil)
                }
            }
            return
        }
        #if targetEnvironment(simulator)
        guard let data = try? JSONSerialization.data(withJSONObject:message.body),
              let state = try? JSONDecoder().decode(Snapshot.self,from:data) else { return }
        if !state.tray.isEmpty && !testing {
            testing = true
            if ProcessInfo.processInfo.arguments.contains("-timerTest") {
                web.evaluateJavaScript("""
                document.querySelectorAll('#gardenWeather button')[4].click();
                document.getElementById('play').click();
                setTimeout(()=>document.getElementById('sleepClock').click(),1100)
                """)
                if ProcessInfo.processInfo.arguments.contains("-expireTest") {
                    DispatchQueue.main.asyncAfter(deadline:.now()+2) {
                        web.evaluateJavaScript("document.getElementById('sleepStart').click()")
                    }
                }
            } else if ProcessInfo.processInfo.arguments.contains("-palette") {
                web.evaluateJavaScript("document.getElementById('looks').click()")
                if ProcessInfo.processInfo.arguments.contains("-bottom") {
                    DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
                        web.evaluateJavaScript("document.querySelector('.treats')?.scrollTo(0, 10000)")
                    }
                }
            } else if ProcessInfo.processInfo.arguments.contains("-jump") {
                web.evaluateJavaScript("document.getElementById('hopStart').click()")
            } else if ProcessInfo.processInfo.arguments.contains("-checkMeadow") {
                let files = (try? FileManager.default.contentsOfDirectory(atPath:Bundle.main.bundleURL.appendingPathComponent("Web/art").path)) ?? []
                let images = files.filter { ["webp","jpg","png"].contains(($0 as NSString).pathExtension) }
                web.callAsyncJavaScript("""
                const broken=[];
                for(const name of images) {
                    const img=new Image();img.src="toyimage://art/"+name;
                    try { await img.decode(); if(!img.naturalWidth) broken.push(name) }
                    catch { broken.push(name) }
                }
                return [images.length,broken]
                """,arguments:["images":images],in:nil,in:.page) { result in
                    NSLog("Image verification %@",String(describing:result))
                }
                web.evaluateJavaScript("""
                if(document.body.dataset.mode!=='2') document.querySelector('#tray [data-toy="2"]').click();
                setTimeout(()=>document.getElementById('looks').click(),1600);
                """)
            } else if ProcessInfo.processInfo.arguments.contains("-checkGarden") {
                if ProcessInfo.processInfo.arguments.contains("-spinGarden") {
                    DispatchQueue.main.asyncAfter(deadline:.now()+3) {
                        web.evaluateJavaScript("document.getElementById('play').click()")
                    }
                }
                web.evaluateJavaScript("if(document.body.dataset.mode!=='3')document.querySelector('#tray [data-toy=\"3\"]').click()")
                DispatchQueue.main.asyncAfter(deadline:.now()+2) {
                    web.evaluateJavaScript("document.querySelectorAll('#gardenWeather button').forEach((b,i)=>{if(i%2===0)b.click()})")
                }
            } else if ProcessInfo.processInfo.arguments.contains("-checkHelp") {
                web.evaluateJavaScript("document.getElementById('level').click()")
            }
        }
        #endif
    }
    #if targetEnvironment(simulator)
    private var testing = false
    #endif

    // Use the game's layout and save state as the single source of truth.
    let bridge = #"""
    (() => {
      const tray = document.querySelector('#tray');
      const send = value => window.webkit.messageHandlers.nativeControls.postMessage(value);
      function rect(el) {
        const r = el.getBoundingClientRect(), s = getComputedStyle(el);
        return !r.width || s.visibility==='hidden' || +s.opacity===0 || document.querySelector('dialog[open]') ||
          document.body.matches('.zen,.winding') ? [] : [r.x,r.y,r.width,r.height];
      }
      let last, pending;
      function update(){
        pending = false;
        const state = {tray:rect(tray)};
        const key = JSON.stringify(state);
        if(last!==key){last=key;send(state)}
      }
      function schedule(){ if(!pending){pending=true;requestAnimationFrame(update)} }
      const observer = new MutationObserver(schedule);
      observer.observe(tray,{attributes:true,childList:true,subtree:true});
      observer.observe(document.body,{attributes:true,attributeFilter:['class','data-mode']});
      new MutationObserver(schedule).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
      for (const type of ['resize','pageshow','transitionend','animationend']) window.addEventListener(type,schedule,true);
      const resize = new ResizeObserver(schedule); resize.observe(tray);
      schedule();
      const failed = new WeakMap();
      window.restoreArtwork = (file,src) => {
        for(const img of document.images) if(failed.get(img)===file && !img.naturalWidth && new URL(img.src).pathname.endsWith('/'+file)){
          failed.delete(img); img.src=src;
        }
      };
      document.addEventListener('error',e=>{
        const img=e.target;
        if(!(img instanceof HTMLImageElement)||!img.src) return;
        const url=new URL(img.src);
        if(url.pathname.startsWith('/art/') && url.searchParams.get('retry')==='3'){
          const file=url.pathname.slice(5);failed.set(img,file);send(file);
        }
      },true);
    })()
    """#
}

final class SoundTouch: NSObject, WKScriptMessageHandler {
    private var engine: CHHapticEngine?
    private var last = -1.0
    private let fallback = UIImpactFeedbackGenerator(style: .heavy)

    func prepare() {
        guard CHHapticEngine.capabilitiesForHardware().supportsHaptics else { return }
        do {
            if engine == nil {
                let e = try CHHapticEngine()
                e.playsHapticsOnly = true
                e.isAutoShutdownEnabled = true
                engine = e
            }
            try engine?.start()
        } catch { engine = nil }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.host == "127.0.0.1",
              let values = message.body as? [Double], values.count == 3 else { return }
        let delay = max(0, min(2, values[0] - Date().timeIntervalSince1970))
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in
            self?.pulse(rate: values[2])
        }
    }

    private func pulse(rate: Double) {
        let now = CACurrentMediaTime()
        guard UIApplication.shared.applicationState == .active, now - last > 0.012 else { return }
        last = now
        let edge = max(0.05, min(1, 0.5 + log2(max(0.1, rate)) * 0.68))
        let hit = CHHapticEvent(eventType: .hapticTransient, parameters: [
            .init(parameterID: .hapticIntensity, value: 1.0),
            .init(parameterID: .hapticSharpness, value: Float(edge))
        ], relativeTime: 0)
        do {
            prepare()
            if let engine {
                let pattern = try CHHapticPattern(events: [hit], parameters: [])
                try engine.makePlayer(with: pattern).start(atTime: CHHapticTimeImmediate)
                return
            }
        } catch { engine = nil }
        fallback.impactOccurred(intensity: 1.0)
    }
}
