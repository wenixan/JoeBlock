const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("joeblockDesktop", true);
