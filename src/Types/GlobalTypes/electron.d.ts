export interface IElectronAPI {
  setTheme: (mode: AppTheme) => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}