import type { AlbumListProps } from '../common/types';

export default function AlbumList(props: AlbumListProps) {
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
