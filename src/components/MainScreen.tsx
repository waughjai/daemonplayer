import { useState } from 'react';
import ArtistScreen from './ArtistScreen';
import AlbumScreen from './AlbumScreen';
import AlbumList from './AlbumList';
import type { MainScreenProps } from '../common/types';
import { SongScreen } from './SongScreen';

export default function MainScreen(props: MainScreenProps) {
    const {
        albumsList,
        artistsList,
        loadSong,
        openedDir,
        selectedSongIndex,
        setSelectedSongIndex,
        setSongQueue,
        songQueue,
        songsList,
    } = props;

    const [screen, setScreen] = useState('songs');
    const [selectedAlbumIndex, setSelectedAlbumIndex] = useState(-1);
    const [selectedArtistIndex, setSelectedArtistIndex] = useState(-1);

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

    return <div>
        { selectedAlbumIndex !== -1 && selectedArtistIndex === -1 && <AlbumScreen
            albumsList={ albumsList }
            artistsList={ artistsList }
            initSongQueue={ initSongQueue }
            selectedAlbumIndex={ selectedAlbumIndex }
            selectedArtistIndex={ selectedArtistIndex }
            selectedSongIndex={ selectedSongIndex }
            setSelectedAlbumIndex={ updateSelectedAlbumIndex }
            setSelectedArtistIndex={ updateSelectedArtistIndex }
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
            { screen === 'songs' && <SongScreen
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
    </div>;
}
