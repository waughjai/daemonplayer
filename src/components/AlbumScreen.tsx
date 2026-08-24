import { LibraryProps } from '../common/types';
import SongList from './SongList';

export default function AlbumScreen(props: LibraryProps) {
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
