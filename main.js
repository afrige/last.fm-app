const { app, BrowserWindow, shell } = require('electron');

const LASTFM_URL = 'https://www.last.fm/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    title: 'Last.fm Desktop',
    backgroundColor: '#ffffff',
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  win.once('ready-to-show', () => {
    win.show();
  });

  win.loadURL(LASTFM_URL);

  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const parsedUrl = new URL(url);

      if (parsedUrl.protocol === 'https:' &&
          parsedUrl.hostname === 'www.last.fm') {
        return { action: 'allow' };
      }

      if (parsedUrl.protocol === 'https:') {
        shell.openExternal(url);
      }
    } catch {
      // Ignore invalid URLs.
    }

    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    try {
      const parsedUrl = new URL(url);

      if (
        parsedUrl.protocol !== 'https:' ||
        parsedUrl.hostname !== 'www.last.fm'
      ) {
        event.preventDefault();

        if (parsedUrl.protocol === 'https:') {
          shell.openExternal(url);
        }
      }
    } catch {
      event.preventDefault();
    }
  });

  win.webContents.on('page-title-updated', (event) => {
    event.preventDefault();
    win.setTitle('Last.fm Desktop');
  });

  win.webContents.on('render-process-gone', (_event, details) => {
    console.error('Last.fm page process exited:', details.reason);
  });
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.lastfm.desktop');
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
