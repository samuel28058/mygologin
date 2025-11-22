const { shell, app, dialog } = require('electron');
const fs = require('fs').promises;
const path = require('path');

module.exports = function setupIpcHandlers(ipcMain) {
  // Open external browser
  ipcMain.handle('open-browser', async (event, url) => {
    try {
      await shell.openExternal(url);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  });

  // Save file
  ipcMain.handle('save-file', async (event, data, filename) => {
    try {
      const { filePath } = await dialog.showSaveDialog({
        defaultPath: filename,
        filters: [
          { name: 'JSON Files', extensions: ['json'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      });

      if (filePath) {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
        return { success: true, filePath };
      }
      return { success: false, cancelled: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  });

  // Get app version
  ipcMain.handle('get-version', () => {
    return app.getVersion();
  });
};

