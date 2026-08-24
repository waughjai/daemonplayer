import { useEffect, useRef, useState } from 'react';

type LibraryProps = {
    albumsList: Album[];
    artistsList: string[];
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

function bytesToBase64(bytes: Uint8Array) {
    const chunkSize = 0x8000; // 32KB chunks
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

function ArtistScreen(props: ArtistScreenProps) {
    const {
        albumsList,
        artistsList,
        selectedArtistIndex,
        setSelectedAlbumIndex,
        setSelectedArtistIndex,
    } = props;

    const artist = artistsList[selectedArtistIndex];
    const albums = albumsList
        .filter(album => album.artist === selectedArtistIndex)
        .sort((a, b) => Number(a.year || 0) - Number(b.year || 0));

    return <div>
        <h2>{ artist }</h2>
        <div>
            { albums.map((album, index) => (
                <button key={ index } onClick={ () => setSelectedAlbumIndex(album.index) }>
                    <h3>{ album.title }</h3>
                    <div>{ album.year }</div>
                    { album.picture && <figure>
                        <img
                            src={ `data:${album.picture.format};base64,${album.picture.data}` }
                            alt="Album Art"
                            width="200"
                            height="200"
                        />
                    </figure> }
                </button>
            )) }
        </div>
        <button onClick={ () => setSelectedArtistIndex(-1) }>Back to Library</button>
    </div>;
}

function AlbumScreen(props: LibraryProps) {
    const {
        albumsList,
        artistsList,
        initSongQueue,
        selectedAlbumIndex,
        selectedArtistIndex,
        selectedSongIndex,
        setSelectedAlbumIndex,
        setSelectedArtistIndex,
        songQueue,
        songsList,
    } = props;

    const album = albumsList[selectedAlbumIndex];
    const trackList = songsList
        .filter(song => song.album === selectedAlbumIndex)
        .sort((a, b) => (a.track || 0) - (b.track || 0));

    return <div>
        <h2>{ album.title }</h2>
        <h3>{ album.artist !== -1 && artistsList[album.artist] }</h3>
        <div>{ album.year }</div>
        { album.picture && <figure>
            <img
                src={ `data:${album.picture.format};base64,${album.picture.data}` }
                alt="Album Art"
                width="200"
                height="200"
            />
        </figure> }
        <SongList
            albumsList={ albumsList }
            artistsList={ artistsList }
            initSongQueue={ initSongQueue }
            selectedAlbumIndex={ selectedAlbumIndex }
            selectedArtistIndex={ selectedArtistIndex }
            selectedSongIndex={ selectedSongIndex }
            setSelectedAlbumIndex={ setSelectedAlbumIndex }
            setSelectedArtistIndex={ setSelectedArtistIndex }
            songQueue={ songQueue }
            songsList={ trackList }
        />
        <button onClick={ () => setSelectedAlbumIndex(-1) }>Back to Library</button>
    </div>;
}

function AlbumList(props: AlbumListProps) {
    const { albumsList, artistsList } = props;

    return <div>
        <h2>Albums</h2>
        { albumsList.length > 0 && <ul>
            { albumsList.map((album, index) => (
                <li key={ index }>
                    { album.picture && <img
                        src={ `data:${album.picture.format};base64,${album.picture.data}` }
                        alt="Album Art"
                        width="50"
                        height="50"
                    /> }
                    { album.title } - { album.artist !== -1 && artistsList[album.artist] }
                </li>
            )) }
        </ul> }
    </div>;
}

function SongList(props: LibraryProps) {
    const {
        albumsList,
        artistsList,
        initSongQueue,
        selectedAlbumIndex,
        selectedArtistIndex,
        selectedSongIndex,
        setSelectedAlbumIndex,
        setSelectedArtistIndex,
        songQueue,
        songsList,
    } = props;

    return <div>
        <table>
            <thead>
                <tr>
                    <th>Track</th>
                    <th>Title / Filename</th>
                    <th>Album</th>
                    <th>Artist</th>
                </tr>
            </thead>
            <tbody>
            { songsList.map((file, index) => (
                <tr key={ index }>
                    <td>{ file.track }</td>
                    <th>
                        <button
                            disabled={ file.index === songQueue[selectedSongIndex] }
                            onClick={ () => initSongQueue(index, songsList) }
                        >
                            { file.title !== '' ? file.title : file.filename }
                        </button>
                    </th>
                    <td>
                        { file.album !== -1 && <button
                            disabled={ selectedAlbumIndex === file.album }
                            onClick={ () => setSelectedAlbumIndex(file.album) }
                        >
                            { albumsList[file.album].title }
                        </button> }
                    </td>
                    <td>
                        { file.artist !== -1 && <button
                            disabled={ selectedArtistIndex === file.artist }
                            onClick={ () => setSelectedArtistIndex(file.artist) }
                        >
                            { artistsList[file.artist] }
                        </button> }
                    </td>
                </tr>
            )) }
            </tbody>
        </table>
    </div>;
}

export default function App() {
    const [songsList, setSongsList] = useState<Song[]>([]);
    const [albumsList, setAlbumsList] = useState<Album[]>([]);
    const [artistsList, setArtistsList] = useState<string[]>([]);
    const [openedDir, setOpenedDir] = useState('');
    const [loadedSong, setLoadedSong] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedSongIndex, setSelectedSongIndex] = useState(-1);
    const [screen, setScreen] = useState('songs');
    const [selectedAlbumIndex, setSelectedAlbumIndex] = useState(-1);
    const [selectedArtistIndex, setSelectedArtistIndex] = useState(-1);
    const [songQueue, setSongQueue] = useState<number[]>([]);
    const audioRef = useRef<HTMLAudioElement>(null);

    const initSongQueue = (index: number, list: Song[]) => {
        setSongQueue(list.slice(index).map(song => song.index));
        setSelectedSongIndex(0);
        loadSong(list[index].filename);
    };

    const updateSelectedAlbumIndex = (index: number) => {
        setSelectedAlbumIndex(index);
        setSelectedArtistIndex(-1);
    };

    const updateSelectedArtistIndex = (index: number) => {
        setSelectedArtistIndex(index);
        setSelectedAlbumIndex(-1);
    };

    const exportData = async () => {
        const data = {
            dir: openedDir,
            songs: songsList,
            albums: albumsList,
            artists: artistsList,
        };

        await electron.exportData(data);
    };

    const importData = async () => {
        const result = await electron.importData();
        if (result) {
            setOpenedDir(result.dir || '');
            setSongsList(result.songs.map((file, index) => ({ ...file, index })) || []);
            setAlbumsList(result.albums.map((album, index) => ({ ...album, index })) || []);
            setArtistsList(result.artists || []);
        }
    };

    const openFolder = async () => {
        setIsLoading(true);

        const { dir, files } = await electron.openDir();
        setOpenedDir(dir);

        const songs = [];
        const albums = [];
        const artists = [];

        for ( let i = 0; i < files.length; i++ ) {
            const file = files[i];
            const data = await electron.loadSongMetadata(dir, file);

            let artistIndex = artists.findIndex(artist => artist === data.artist);
            if (artistIndex === -1 && data.artist !== '') {
                artists.push(data.artist);
                artistIndex = artists.length - 1;
            }

            let albumIndex = albums.findIndex(album => album.title === data.album);
            if (albumIndex === -1 && data.album !== '') {
                albums.push({
                    title: data.album,
                    artist: artistIndex,
                    year: data.year || null,
                    picture: data.picture !== null && data.picture !== undefined ? {
                        data: bytesToBase64(data.picture.data),
                        format: data.picture.format,
                    } : null,
                    index: albums.length,
                });
                albumIndex = albums.length - 1;
            }
            
            songs.push({
                index: i,
                filename: file,
                track: data.track || null,
                title: data.title || '',
                album: albumIndex,
                artist: artistIndex,
                    year: data.year || null,
            });
        }

        setSongsList(songs);
        setAlbumsList(albums);
        setArtistsList(artists);
        setIsLoading(false);
    };

    const loadSong = async (file: string) => {
        if (loadedSong) {
            URL.revokeObjectURL(loadedSong);
            setLoadedSong(null);
        }

        const data = await electron.loadSong(openedDir, file);
        const bytes = new Uint8Array(data);
        const blob = new Blob([bytes], { type: 'audio/mpeg' });
        const url = URL.createObjectURL(blob);
        setLoadedSong(url);
    };

    useEffect(() => {
        if (audioRef.current && loadedSong) {
            audioRef.current.load();
            audioRef.current.play();
            audioRef.current.onended = () => {
                setSelectedSongIndex(selectedSongIndex => {
                    const nextIndex = selectedSongIndex < songQueue.length - 1 ? selectedSongIndex + 1 : -1;
                    if (nextIndex !== -1) {
                        loadSong(songsList[songQueue[nextIndex]].filename);
                    }
                    return nextIndex;
                });
            };
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loadedSong]);

    useEffect(() => {
        //window.electronAPI.on( `loadedDirFiles`, onLoadedDirFiles );
    }, []);

    return <div>
        { ! isLoading && songsList.length === 0 && <div>
            <button onClick={ openFolder }>Open Folder</button>
            <button onClick={ importData }>Import Data</button>
        </div> }
        { isLoading && <p>Loading...</p> }
        { songsList.length > 0 && <div>
            <div>
                <audio controls ref={ audioRef }>
                    <source src={ loadedSong || undefined } type="audio/mpeg" />
                    Your browser does not support the audio element.
                </audio>
            </div>
            { selectedAlbumIndex !== -1 && selectedArtistIndex === -1 && <AlbumScreen
                albumsList={ albumsList }
                artistsList={ artistsList }
                initSongQueue={ initSongQueue }
                selectedAlbumIndex={ selectedAlbumIndex }
                selectedArtistIndex={ selectedArtistIndex }
                selectedSongIndex={ selectedSongIndex }
                setSelectedAlbumIndex={ updateSelectedAlbumIndex }
                setSelectedArtistIndex={ setSelectedArtistIndex }
                songQueue={ songQueue }
                songsList={ songsList }
            /> }
            { selectedAlbumIndex === -1 && selectedArtistIndex !== -1 && <ArtistScreen
                albumsList={ albumsList }
                artistsList={ artistsList }
                selectedArtistIndex={ selectedArtistIndex }
                setSelectedAlbumIndex={ updateSelectedAlbumIndex }
                setSelectedArtistIndex={ updateSelectedArtistIndex }
            /> }
            { selectedAlbumIndex === -1 && selectedArtistIndex === -1 && <div>
                <nav>
                    <button disabled={ screen === 'songs' } onClick={ () => setScreen('songs') }>Songs</button>
                    <button disabled={ screen === 'albums' } onClick={ () => setScreen('albums') }>Albums</button>
                </nav>
                { screen === 'albums' && <AlbumList albumsList={ albumsList } artistsList={ artistsList } /> }
                { screen === 'songs' && <SongList
                    albumsList={ albumsList }
                    artistsList={ artistsList }
                    initSongQueue={ initSongQueue }
                    selectedAlbumIndex={ selectedAlbumIndex }
                    selectedArtistIndex={ selectedArtistIndex }
                    selectedSongIndex={ selectedSongIndex }
                    setSelectedAlbumIndex={ updateSelectedAlbumIndex }
                    setSelectedArtistIndex={ updateSelectedArtistIndex }
                    songsList={ songsList }
                    songQueue={ songQueue }
                /> }
            </div> }
            <div>
                <button onClick={ exportData }>Export Data</button>
            </div>
        </div> }
    </div>;
}
