// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
    exportData: (data) => ipcRenderer.invoke('exportData', data),
    importData: () => ipcRenderer.invoke('importData'),
    openDir: () => ipcRenderer.invoke('openDir'),
    loadSong: (dir, file) => ipcRenderer.invoke('loadSong', dir, file),
    loadSongMetadata: (dir, file) => ipcRenderer.invoke('loadSongMetadata', dir, file),
});
