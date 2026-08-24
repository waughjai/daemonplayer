import { useEffect, useState } from 'react';
import MainApp from './MainApp';
import NoSongsScreen from './NoSongsScreen';

export default function App() {
    const [songsList, setSongsList] = useState<Song[]>([]);
    const [albumsList, setAlbumsList] = useState<Album[]>([]);
    const [artistsList, setArtistsList] = useState<string[]>([]);
    const [openedDir, setOpenedDir] = useState('');

    useEffect(() => {
        //window.electronAPI.on( `loadedDirFiles`, onLoadedDirFiles );
    }, []);

    return <div>
        { songsList.length === 0 && <NoSongsScreen
            setSongsList={ setSongsList }
            setAlbumsList={ setAlbumsList }
            setArtistsList={ setArtistsList }
            setOpenedDir={ setOpenedDir }
        /> }
        { songsList.length > 0 && <MainApp
            albumsList={ albumsList }
            artistsList={ artistsList }
            openedDir={ openedDir }
            songsList={ songsList }
        /> }
    </div>;
}
