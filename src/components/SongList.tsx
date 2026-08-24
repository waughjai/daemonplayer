import type { LibraryProps } from '../common/types';

export default function SongList(props: LibraryProps) {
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
