// Mirrors the English message keys in play.js, including the same function arguments.
window.toyChinese = {
countsTitle:"记录游玩次数",countsStory:"游戏会统计访问、回合和回访次数。进度与首次、最近游玩的日期只保存在本机。",
hop:["果冻跳跳","左右拖动，往上跳呀","最高分","再来","歇一歇","继续","暂停","新纪录","退出果冻跳跳"],
growSong:"每升一级添一个音符，集满 12 个就有一首歌。集齐四首，解锁串烧。",
afterSong:"每升一级换一个音符。可以单曲循环，也可以四首轮流听。",followMusic:"玩哪个玩具，音乐都会跟着你。",otherTabs:"切换标签页也继续播放",resume:"继续",loopGarden:i=>"循环播放"+i,lift:"松手再来",charging:i=>i===100?"松手啦！":"松手 · "+i+"%",firstNote:"你的第一颗音符",firstPop:"轻点一片花瓣吧。",
toy:["小花","果冻","草地","花园","切切沙","脆皮棒"],squeezeAgain:i=>"再捏捏 · "+i+"%",controls:"声音与操作",hold:i=>"按住 · "+i+"%",
lessonKey:["空格弹开花瓣。","按住空格再松开。","空格刷过一排草。","空格拉动拉环。","右方向键切一片。","空格敲开一块。"],
lead:["点点花瓣","按住再松手","刷刷小草","向下拉环","往下划","逐块点一点"],
action:["轻点花瓣，也可以绕圈划。","按住，松手，再捏一下。","划过草地，找找藏着的图案。","把拉环往下拉，再松手。","往下划一次，切一片。","轻点每一块，敲开脆皮。"],
freeRound:"随便玩，每局添一个音符。",notesTo:(i,t)=>"再集 "+i+" 个音符解锁"+t,roundsTo:(i,t)=>"再玩 "+i+" 局解锁"+t,addsNote:i=>"每局为"+i+"添一个音符。",completeTune:i=>i+"完成啦",hearSong:i=>"播放"+i,levelPrize:i=>"第 "+i+" 级",seeSet:"查看收藏",awardAt:(i,t)=>t+" · "+i,lap:"第一圈",finishLap:"玩完一圈，就能自由挑玩具啦。",allToys:"六个玩具都到齐啦",chooseToy:"挑个玩具吧",playNow:"开玩",then:i=>"下一个："+i,afterToy:i=>i+"之后",showGesture:"看示范",keepPlaying:"接着玩",trail:(i,t)=>i+" · "+t,gardenStop:"花园",finishStop:"装扮",suite:"串烧",fullSet:"全套",
sand:"晚霞 蓝湖 青柠 莓果 蜜桃 潮汐 甜瓜 晨曦 鸢尾 蜂蜜 三色冰淇淋 果子冰 月食 薄荷 火焰 樱花 棱镜 绿洲 极光 蛋白石".split(" "),
snap:"焦糖 草莓 抹茶 午夜 柠檬 曲奇 紫薯 薄荷巧克力 芒果 摩卡 椰子 李子 花生 蓝牛奶 玫瑰 黑莓 开心果 篝火 生日 星尘".split(" "),
filling:"海盐焦糖 草莓旋纹 莓果冰沙 薄荷脆粒 柠檬酱 曲奇奶油 紫薯椰香 薄荷软糖 芒果芭乐 咖啡脆粒 菠萝奶油 李子酱 花生软糖 蓝莓牛奶 玫瑰开心果 莓果芝士 樱桃脆脆 烤棉花糖 彩糖蛋糕 紫罗兰星星".split(" "),
inside:i=>i+"夹心",sandRule:"两边都能切，里面藏着小伙伴哦。",snapRule:"一块块点开脆皮，敲两下之间也能戳一戳。",unlockedSand:"解锁切切沙",trySand:"按住切沙",toSand:i=>"再玩 "+i+" 局解锁切切沙。",unlockedSnap:"解锁脆皮棒",trySnap:"轻点敲开脆皮",toSnap:i=>"再玩 "+i+" 局解锁脆皮棒。",
remaining:(i,t,e)=>["再弹 "+t+" 片花瓣","已装满 "+e+"%","已修剪 "+e+"%",t?"再拉出 "+t+" 颗珠子":"松手","还剩 "+t+" 片","还剩 "+t+" 块"][i],
stir:"搅一搅，把果冻装满。",pours:["清透","旋涡","汽水","千层"],smooth:"解锁旋涡",fillMore:i=>"再装满 "+i+" 次解锁旋涡。",meet:i=>"弹完花瓣，认识"+i+"。",
round:["弹完花瓣就升级。","按住装满，松手晃一晃。","剪完整片草地就升级。","点播放循环听，拉环添音符。","按住或划动切一片，松手再来。","点一点每块巧克力。"],
ladder:"升级能得到什么",backToGoal:"回到下一级目标",levelUp:"升级啦",oneRound:"一局升一级。",firstSteps:"每局升一级，收获一枚挂饰和一个花园音符。",lastSteps:"玩完一局就升级，换一个音符，添一款新装扮。",others:"玩完一局就升级，歌曲也会换一个音符。",allOpen:"每局都会换一个音符。",
milestone:["玩完一个玩具就解锁下一个。","玩三局解锁切切沙。推倒八片，沙堆又会长出来。","玩四局解锁脆皮棒。敲开全部脆皮，找到小伙伴。","12 个音符解锁樱桃山、蓝湖沙和草莓脆皮。","24 个音符解锁蜂蜜磨坊、青柠沙和抹茶脆皮。","36 个音符解锁星光、莓果沙和午夜脆皮。","完成四首各有 12 个音符的歌，就能听串烧。","只玩一个玩具也能集齐所有装扮。"],
bonus:"新装扮",nextLevel:"下一级",eachNote:i=>"音符 "+i+" / 12",moreLevels:i=>"再玩 "+i+" 局",swap:"新音符",newGarden:i=>"解锁"+i,charmRule:"点一下选挂饰，划过就能听到音符。",collection:"收藏",use:"使用",getPlaying:"开玩",lockedPiece:"未解锁",audition:"试听",allSet:"176 件全收齐啦。",preview:"90 级预览，随便挑。",guide:"点一下，看看怎么获得。",useCharm:"点「使用」，让它蹦出来。",by:(i,t,e)=>"再玩 "+i+" 局"+t+"，或升到 "+e+" 级。",together:"四座花园",symphony:"在花园点播放，循环听全部 48 个音符。",finale:"完成四首歌，在 48 级解锁串烧。",playSuite:"播放串烧",songs:i=>i+" / 4 首",shelfToys:["花花","果冻","草地","音乐盒"],extras:"每局添一款装扮，换一个音符。",medley:"四首歌循环播放",allCharms:"全部 48 枚挂饰",tools:["弹花瓣","捏果冻","剪草坪","音乐花园","切切沙","脆皮棒"],tune:"滑动演奏，按住循环。",lockedLoop:"松手继续听。",
coats:["原味","露珠","果冻","彩糖","珍珠","星尘"],flavors:["樱桃","柑橘","蓝莓","星星糖","奇异果","草莓"],palsUnit:"伙伴",pairTitle:"套装",pairs:["花园","切切沙","脆皮棒"],sliceHint:"切完八片",snapHint:"敲开整层脆皮",anyToy:"玩完一局升一级。",picnic:["草莓","西瓜","橙子","冰淇淋","纸杯蛋糕","蜜罐"],sky:["太阳","风筝","气球","雨滴","土星","流星"],sides:["图案","伙伴","野餐","天空"],foundPals:"解锁六位草地伙伴",pals:["蜜蜂","小蘑菇","鲸鱼","虎斑猫","兔兔","蝴蝶"],mowMore:i=>"再剪 "+i+" 片草地，认识六位伙伴。",patterns:["雏菊","爱心","星星","樱桃","月亮","彩虹"],gardens:["金凤花","樱桃山","蜂蜜磨坊","星光"],pieces:"雏菊 蘑菇 蜜蜂 水果 蝴蝶 彩虹 灯笼 瓢虫 蜗牛 风车 情书 气球".split(" "),fruits:["橙子","樱桃","蜜桃","蓝莓"],charms:"挂饰",newest:"最新",plain:"关闭",selected:"最爱",upNext:"接下来",goal:"下一枚挂饰",
task:(i,t)=>["再弹 "+t+" 片花瓣。","捏一捏，装满果冻。","剪完剩下的小草。","拉出 12 颗珠子再松手。","再切 "+t+" 片。","再敲开 "+t+" 块。"][i],also:i=>"还能解锁"+i+"。",placed:i=>"已添加"+i,previous:"上一座花园",forward:"下一座花园",first:"玩完一局得到第一枚挂饰，每枚挂饰都会给音乐盒添一个音符。",collect:"每级添一枚挂饰和一个音符。点选弹出的小挂饰，滑动演奏。",listen:"播放音符",stop:"停止播放",voices:["铃铛","水滴","木头","水晶"],complete:"48 枚挂饰收齐啦。",reminder:"点选弹出的挂饰，划过挂饰就能演奏。",remix:"玩完一局，换一个花园音符。",quiet:"原声",active:i=>"每次弹出"+i,locked:i=>i+" 级获得",
actions:["弹弹花瓣，拉拉笑脸。","按住再松手装满果冻，拨一下水果。","刷过小草，找出图案。","演奏收集的音符，拉环添一个。","划动或按住切沙。","轻点每块巧克力。"],
tips:["空格弹花瓣，按住回车配合方向键拉伸，R 补满。","按住空格捏果冻，方向键拉伸，回车拨水果，R 重置。","空格剪一排草，回车摸摸草地，R 让小草再长出来。","A S D J K L 演奏，W 拉环，空格播放，Shift 加空格循环，方向键切换花园。","按住空格切沙，方向键选边，R 重建沙堆。","空格或回车敲开一块，方向键选边，R 换新脆皮。"],
keys:[["1–6","花花"],["7 · 8","果冻、草地"],["9 · X","切切沙、脆皮棒"],["0","音乐花园"],["M · F","声音、专注模式"],["Z · ±","放大查看、缩放"],["C · H","装扮、等级与帮助"],["R","重置玩具"]],
type:["花朵玩具","果冻玩具","草地玩具","音乐花园","太空沙","巧克力脆皮雪糕"],looks:["花花和装扮","果冻口味","草地图案","音乐花园","彩沙颜色","巧克力脆皮"],pick:["选朵花或装扮","挑个口味","挑个图案","挑座花园","挑种沙色","挑款脆皮"],refill:["补满花瓣","重置果冻","让小草长回来","点亮花园","重建沙堆","换新脆皮"],unit:["装扮","口味","图案","花园","颜色","脆皮"],
play:"循环播放花园音乐",pause:"暂停音乐",repeat:"循环播放",on:"白天",off:"夜晚",keyboard:"键盘操作",tray:"挑个玩具",flowers:"花花",pin:"保留这款装扮",level:"等级",of:"共",petals:"片花瓣",help:"玩法",mute:"静音",unmute:"打开声音",testTap:"试试看",sentTap:"已震动两次，力度由手机决定。",blockedTap:"浏览器无法启动震动。",noTap:"浏览器不支持震动。",audio:"声音",buzz:"震动",zen:"专注模式",zoom:"缩放",doneZoom:"完成",desktopZoom:"拖动移动 · 滚动缩放",center:"适应屏幕",near:"放大",far:"缩小",playAgain:"完成，回去玩",inspect:"拖动移动 · 双指缩放",back:"返回",close:"关闭",unlock:i=>"解锁"+i,added:i=>i+"已入园",joined:i=>i+"准备好啦",more:i=>"还差 "+i+" 个音符",again:"点播放听串烧。每升一级，四首歌里会换一个音符。",next:(i,t)=>["弹完一圈获得","装满果冻获得","剪完小草获得"][i]+t+"。",pinCharm:"保留",keep:"照样能升级哦。",notes:"音符",note:"音符",garden:"去花园",move:"分享或保存",invite:"分享",take:"我的进度",clean:"复制游戏链接",friends:"扫码开玩。",separate:"朋友会有自己的收藏，你的进度不会变。",title:"带着游戏走",scan:i=>"扫码在另一台设备打开第 "+i+" 级。",save:"打开存档",copy:"复制进度链接",copied:"链接已复制",transfer:"链接只复制一次进度，之后各设备独立存档。",local:"当前无法自动存档，请复制链接留住收藏。",invalid:"进度链接不完整，你的收藏仍然安全。"
};
const root = document.documentElement;
const lang = window.appLanguage || (navigator.language.startsWith("zh") ? "zh" : "en");
root.lang = lang;
document.title = lang === "zh" ? "解压玩具" : "LuckySleep";
window.addEventListener("DOMContentLoaded", () => {
  if (lang !== "zh") return;
  const labels = {"How to play and progress":"玩法与进度","Choose a finish":"挑款装扮","Choose a finish (C)":"挑款装扮 (C)","Wind the music box":"给音乐盒上发条","Zoom":"缩放","Zoom out":"缩小","Zoom in":"放大","Fit toy":"适应屏幕","Back":"返回","Close":"关闭","Choose a toy":"挑个玩具","Focus mode":"专注模式","Focus mode (F)":"专注模式 (F)","Sound":"声音","Mute (M)":"静音 (M)","Refill the petals":"补满花瓣","Refill the petals (R)":"补满花瓣 (R)"};
  for (const el of document.querySelectorAll("[aria-label],[title]")) {
    for (const attr of ["aria-label","title"]) {
      const value = el.getAttribute(attr);
      if (labels[value]) el.setAttribute(attr,labels[value]);
      if (value?.startsWith("Pop a petal with Space")) el.setAttribute(attr,window.toyChinese.tips[0]);
    }
  }
});
