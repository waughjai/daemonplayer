import type { ArtistScreenProps } from '../common/types';

export default function ArtistScreen(props: ArtistScreenProps) {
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
