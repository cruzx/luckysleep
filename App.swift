import UIKit
import WebKit
import Network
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
  let vc=UIViewController()
  w.rootViewController=vc
  let config=WKWebViewConfiguration()
  let touch=SoundTouch()
  touch.prepare()
  config.userContentController.add(touch,name:"soundTouch")
  config.allowsInlineMediaPlayback=true
  config.mediaTypesRequiringUserActionForPlayback=[]
  let web=WKWebView(frame:w.bounds,configuration:config)
  web.scrollView.contentInsetAdjustmentBehavior = .never
  web.scrollView.bounces=false
  vc.view=web
  w.makeKeyAndVisible()
  let params=NWParameters.tcp
  params.requiredLocalEndpoint = .hostPort(host:"127.0.0.1",port:18932)
  let listener=try! NWListener(using:params)
  server=listener
  listener.stateUpdateHandler={state in
   if case .ready=state {DispatchQueue.main.async{web.load(URLRequest(url:URL(string:"http://127.0.0.1:18932/game.html")!))}}
  }
  let queue=DispatchQueue(label:"Toy")
  listener.newConnectionHandler={ c in
   c.start(queue:queue)
   c.receive(minimumIncompleteLength:1,maximumLength:65536){ bytes,_,_,_ in
    let fields=String(decoding:bytes ?? Data(),as:UTF8.self).split(separator:" ")
    guard fields.count>1,let path=URLComponents(string:String(fields[1]))?.path,!path.contains("..") else {c.cancel();return}
    let file=Bundle.main.bundleURL.appendingPathComponent("Web").appendingPathComponent(path)
    let data=try? Data(contentsOf:file)
    let mime=["html":"text/html; charset=utf-8","js":"application/javascript","webp":"image/webp","png":"image/png","woff2":"font/woff2","mp4":"video/mp4","jpg":"image/jpeg"][file.pathExtension] ?? "application/octet-stream"
    let status=data == nil ? "404 Not Found":"200 OK"
    let header="HTTP/1.1 \(status)\r\nContent-Type: \(mime)\r\nContent-Length: \(data?.count ?? 0)\r\nConnection: close\r\n\r\n"
    c.send(content:Data(header.utf8)+(data ?? Data()),completion:.contentProcessed{_ in c.cancel()})
   }
  }
  listener.start(queue:queue)

 }
}

import CoreHaptics

final class SoundTouch: NSObject, WKScriptMessageHandler {
    private var engine: CHHapticEngine?
    private var last = -1.0
    private let fallback = UIImpactFeedbackGenerator(style: .soft)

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
            self?.pulse(values[1], values[2])
        }
    }

    private func pulse(_ gain: Double, _ rate: Double) {
        let now = CACurrentMediaTime()
        guard UIApplication.shared.applicationState == .active, now - last > 0.012 else { return }
        last = now
        let strength = min(1, 0.23 + gain * 1.45)
        let edge = max(0.05, min(1, 0.5 + log2(max(0.1, rate)) * 0.68))
        let hit = CHHapticEvent(eventType: .hapticTransient, parameters: [
            .init(parameterID: .hapticIntensity, value: Float(strength)),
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
        fallback.impactOccurred(intensity: strength)
    }
}
