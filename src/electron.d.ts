interface SongMetadata {
  title: string;
  album: string;
  artist: string;
  track?: number | null;
  year?: number | string | null;
  picture?: {
    data: Uint8Array;
    format: string;
  } | null;
}

interface Song {
  index: number;
  filename: string;
  track: number | null;
  title: string;
  album: number;
  artist: number;
  year: number | string | null;
}

interface Album {
  index: number;
  title: string;
  artist: number;
  year: number | string | null;
  picture: {
    data: string;
    format: string;
  } | null;
}

type Artist = string;

interface ImportedData {
  dir?: string;
  songs: Song[];
  albums: Album[];
  artists: string[];
}

interface ElectronAPI {
  exportData: (data: unknown) => Promise<void>;
  importData: () => Promise<ImportedData | undefined>;
  openDir: () => Promise<{ dir: string; files: string[] }>;
  loadSong: (dir: string, file: string) => Promise<ArrayBuffer | Uint8Array>;
  loadSongMetadata: (dir: string, file: string) => Promise<SongMetadata>;
}

interface Window {
  electron: ElectronAPI;
}

declare const electron: ElectronAPI;

declare module 'electron-squirrel-startup' {
  const started: boolean;
  export default started;
}

declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string | undefined;
declare const MAIN_WINDOW_VITE_NAME: string;