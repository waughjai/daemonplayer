import { app, dialog, ipcMain, BrowserWindow, type IpcMainInvokeEvent } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import fs from 'fs';
import { parseFile } from 'music-metadata';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
  }

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

const exportData = async (_event: IpcMainInvokeEvent, data: unknown) => {
	const result = await dialog.showSaveDialog({
		title: 'Export Data',
		defaultPath: 'data.json',
		filters: [
			{ name: 'JSON', extensions: ['json'] }
		]
	});

	if (!result.canceled) {
		const filePath = result.filePath;
		await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2));
	}
};

const importData = async () => {
	const result = await dialog.showOpenDialog({
		title: 'Import Data',
		properties: ['openFile'],
		filters: [
			{ name: 'JSON', extensions: ['json'] }
		]
	});

	if (!result.canceled) {
		const filePath = result.filePaths[0];
		const data = await fs.promises.readFile(filePath, 'utf-8');
		return JSON.parse(data);
	}
};

const openDir = async () => {
    const result = await dialog.showOpenDialog({
        properties: ['openDirectory']
    });

    if (!result.canceled) {
        const dir = result.filePaths[0];
        const files = await fs.promises.readdir(dir);
        return { dir, files };
    } else {
        console.log('No directory selected');
    }
};

const loadSong = async (_event: IpcMainInvokeEvent, dir: string, file: string) => {
    const filePath = path.join(dir, file);
    const data = await fs.promises.readFile(filePath);
    return data;
};

const loadSongMetadata = async (_event: IpcMainInvokeEvent, dir: string, file: string): Promise<SongMetadata> => {
	try {
		const filePath = path.join(dir, file);
		const metadata = await parseFile(filePath);
		return {
			title: metadata.common.title || '',
			album: metadata.common.album || '',
			artist: metadata.common.artist || '',
			track: metadata.common.track && metadata.common.track.no ? metadata.common.track.no : null,
      year: metadata.common.year || metadata.common.date || null,
			picture: metadata.common.picture && metadata.common.picture.length > 0 ? metadata.common.picture[0] : null
		};
	} catch (error) {
		console.error(`Error reading metadata for ${file}:`, error);
		return {
			title: '',
			album: '',
			artist: ''
		};
	}
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  ipcMain.handle('exportData', exportData);
  ipcMain.handle('importData', importData);
  ipcMain.handle('openDir', openDir);
  ipcMain.handle('loadSong', loadSong);
  ipcMain.handle('loadSongMetadata', loadSongMetadata);

  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
