const { app, BrowserWindow, shell } = require("electron");
const path = require("path");

// Start JoeBlock's existing Express search/API server in the Electron process.
require("./server");

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 980,
    minHeight: 680,
    title: "JoeBlock",
    backgroundColor: "#080d1c",
    autoHideMenuBar: true,
    webPreferences: {
      // Electron's embedded <webview> creates a separate webContents for the
      // destination site. It avoids the iframe X-Frame-Options restriction.
      webviewTag: true,
      preload: path.join(__dirname, "desktop-preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    // Open pop-up links in the user's regular browser instead of silently
    // creating untracked windows. Main embedded navigation stays in JoeBlock.
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.loadURL("http://127.0.0.1:3000");
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
