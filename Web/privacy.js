(() => {
  const zh = document.documentElement.lang.startsWith("zh");
  const sheet = document.querySelector("#sheet");
  const box = document.querySelector("#box");
  const policy = document.createElement("details");
  policy.style.cssText = "margin:16px 4px;padding-bottom:12px;font-size:15px;line-height:1.55;text-align:left;color:inherit";
  const heading = document.createElement("summary");
  heading.textContent = zh ? "隐私政策" : "Privacy Policy";
  heading.style.cssText = "cursor:pointer;text-align:center;padding:10px";
  policy.append(heading);
  const paragraphs = zh ? [
    "niie解压由 Shenzhen Julab Cultural Technology Co., Ltd. 提供。无需注册，玩具、音乐和自然声均可离线使用。",
    "游戏进度、收藏和音量偏好保存在本机，用于恢复你的体验。我们不将这些记录上传至开发者服务器，不接入广告或跨应用跟踪，也不出售这些数据。",
    "删除 App 会移除本机的应用数据。系统备份由你的设备设置管理。主动分享时，所选接收方会看到分享内容。若有疑问，请通过 App Store 的 App 支持页面联系开发者。"
  ] : [
    "niie is provided by Shenzhen Julab Cultural Technology Co., Ltd. No account is required. Toys, music and nature sounds work offline.",
    "Progress, collections and volume preferences stay on your device so you can pick up where you left off. We do not send these records to our servers, sell them, serve ads or track you across apps.",
    "Deleting the app removes its local data. Your device settings control system backups. If you choose to share, recipients can see what you send. For help, use App Support on our App Store page."
  ];
  for (const text of paragraphs) {
    const p = document.createElement("p");
    p.textContent = text;
    policy.append(p);
  }
  const update = () => {
    if (box.dataset.page === "level" && box.open && !sheet.contains(policy)) {
      policy.open = false;
      sheet.append(policy);
    } else if (box.dataset.page !== "level" && policy.isConnected) policy.remove();
  };
  const observer = new MutationObserver(update);
  observer.observe(box, {attributes:true,attributeFilter:["open","data-page"]});
  observer.observe(sheet, {childList:true});
  update();
})();
