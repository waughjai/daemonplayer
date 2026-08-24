import { useEffect, useRef, useState } from 'react';
import AudioControls from './AudioControls';
import MainScreen from './MainScreen';

type MainAppProps = {
    albumsList: Album[];
    artistsList: Artist[];
    openedDir: string;
    songsList: Song[];
};

export default function MainApp(props: MainAppProps) {
    const {
        albumsList,
        artistsList,
        openedDir,
        songsList,
    } = props;

    const [loadedSong, setLoadedSong] = useState<string | null>(null);
    const [songQueue, setSongQueue] = useState<number[]>([]);
    const [selectedSongIndex, setSelectedSongIndex] = useState(-1);
    const audioRef = useRef<HTMLAudioElement>(null);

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

    return <div>
        <AudioControls audioRef={ audioRef } loadedSong={ loadedSong } />
        <MainScreen
            albumsList={ albumsList }
            artistsList={ artistsList }
            loadSong={ loadSong }
            openedDir={ openedDir }
            selectedSongIndex={ selectedSongIndex }
            setSelectedSongIndex={ setSelectedSongIndex }
            setSongQueue={ setSongQueue }
            songQueue={ songQueue }
            songsList={ songsList }
        />
    </div>;
}
