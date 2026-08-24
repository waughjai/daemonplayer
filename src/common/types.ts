type LibraryProps = {
    albumsList: Album[];
    artistsList: Artist[];
    initSongQueue: (index: number, list: Song[]) => void;
    selectedAlbumIndex: number;
    setSelectedAlbumIndex: (index: number) => void;
    selectedArtistIndex: number;
    setSelectedArtistIndex: (index: number) => void;
    selectedSongIndex: number;
    songQueue: number[];
    songsList: Song[];
};

type ArtistScreenProps = Pick<
    LibraryProps,
    'albumsList' | 'artistsList' | 'selectedArtistIndex' | 'setSelectedAlbumIndex' | 'setSelectedArtistIndex'
>;

type AlbumListProps = Pick<LibraryProps, 'albumsList' | 'artistsList'>;

type AudioControlsProps = {
    loadedSong: string | null;
    audioRef: React.RefObject<HTMLAudioElement | null>;
}

type MainScreenProps = {
    albumsList: Album[];
    artistsList: Artist[];
    loadSong: (file: string) => Promise<void>;
    openedDir: string;
    selectedSongIndex: number;
    setSelectedSongIndex: (index: number) => void;
    setSongQueue: (queue: number[]) => void;
    songQueue: number[];
    songsList: Song[];
}

type NoSongsScreenProps = {
    setSongsList: (songs: Song[]) => void;
    setAlbumsList: (albums: Album[]) => void;
    setArtistsList: (artists: string[]) => void;
    setOpenedDir: (dir: string) => void;
}

type SongScreenProps = {
    albumsList: Album[];
    artistsList: Artist[];
    initSongQueue: (index: number, list: Song[]) => void;
    selectedAlbumIndex: number;
    setSelectedAlbumIndex: (index: number) => void;
    selectedArtistIndex: number;
    setSelectedArtistIndex: (index: number) => void;
    selectedSongIndex: number;
    songQueue: number[];
    songsList: Song[];
};

export type {
    AlbumListProps,
    ArtistScreenProps,
    AudioControlsProps,
    LibraryProps,
    MainScreenProps,
    NoSongsScreenProps,
    SongScreenProps,
};
