'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('lamp', {
  init: () => ipcRenderer.invoke('lamp:init'),
  token: (force) => ipcRenderer.invoke('lamp:token', !!force),
  state: (s) => ipcRenderer.send('lamp:state', s),
  setting: (k, v) => ipcRenderer.send('lamp:setting', k, v),
  reload: () => ipcRenderer.send('lamp:reload'),
  mark: (n) => ipcRenderer.send('lamp:mark', n),
  drm: () => ipcRenderer.invoke('lamp:drm'),
  action: (a) => ipcRenderer.send('lamp:action', a),
  openExternal: (u) => ipcRenderer.send('lamp:open-external', u),
  wbStatus: () => ipcRenderer.invoke('lamp:wb-status'),
  wbPick: (kind) => ipcRenderer.invoke('lamp:wb-pick', kind),
  histAdd: (p) => ipcRenderer.send('lamp:hist-add', p),
  histGet: () => ipcRenderer.invoke('lamp:hist-get'),
  histClear: () => ipcRenderer.invoke('lamp:hist-clear'),
  wb: (a) => ipcRenderer.send('lamp:wb', a),
  onCommand: (cb) => ipcRenderer.on('lamp:cmd', (_e, c, a) => cb(c, a))
});
