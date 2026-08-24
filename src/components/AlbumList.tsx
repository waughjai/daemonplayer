import { useCallback, useEffect, useRef, useState } from 'react';
import type { AlbumListProps } from '../common/types';

export default function AlbumList(props: AlbumListProps) {
    const { albumsList, artistsList } = props;

    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const [albums, setAlbums] = useState<Album[]>(albumsList);
    const [searchTerm, setSearchTerm] = useState<string>('');

    const applySearchToAlbums = useCallback(() => {
        const searchTerm = searchInputRef.current?.value.toLowerCase() || '';
        if (searchTerm === '') {
            setAlbums(albumsList);
            return;
        }

        const filteredAlbums = albumsList.filter(album =>
            album.title.toLowerCase().includes(searchTerm)
        );
        setAlbums(filteredAlbums);
    }, [albumsList]);

    const clearSearch = () => {
        if (searchInputRef.current) {
            searchInputRef.current.value = '';
        }
        setAlbums(albumsList);
    };

    const updateSearchTerm = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setSearchTerm(value);
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'f' && event.ctrlKey) {
                event.preventDefault();
                searchInputRef.current?.focus();
            }
            else if (event.key === 'Escape') {
                searchInputRef.current?.blur();
                setSearchTerm('');
                setAlbums(albumsList);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        const handleConfirm = (event: KeyboardEvent) => {
            if (event.key === 'Enter' && document.activeElement === searchInputRef.current) {
                event.preventDefault();
                applySearchToAlbums();
            }
        };

        window.addEventListener('keydown', handleConfirm);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keydown', handleConfirm);
        };
    }, [applySearchToAlbums, albumsList]);

    return <div>
        <h2>Albums</h2>
        <div>
            <input
                ref={ searchInputRef }
                type="text"
                placeholder="Search..."
                value={ searchTerm }
                onChange={ updateSearchTerm }
            />
            <button onClick={ applySearchToAlbums }>Search</button>
            <button onClick={ clearSearch }>Clear</button>
        </div>
        { albums.length > 0 && <ul>
            { albums.map((album, index) => (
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
