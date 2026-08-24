// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
    exportData: (data: unknown) => ipcRenderer.invoke('exportData', data),
    importData: () => ipcRenderer.invoke('importData'),
    openDir: () => ipcRenderer.invoke('openDir'),
    loadSong: (dir: string, file: string) => ipcRenderer.invoke('loadSong', dir, file),
    loadSongMetadata: (dir: string, file: string) => ipcRenderer.invoke('loadSongMetadata', dir, file),
});
