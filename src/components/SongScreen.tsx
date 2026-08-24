import { useCallback, useEffect, useRef, useState } from 'react';
import type { SongScreenProps } from '../common/types';
import SongList from './SongList';

export function SongScreen(props: SongScreenProps) {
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

    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const [songs, setSongs] = useState<Song[]>(songsList);
    const [searchTerm, setSearchTerm] = useState<string>('');

    const applySearchToSongs = useCallback(() => {
        const searchTerm = searchInputRef.current?.value.toLowerCase() || '';
        if (searchTerm === '') {
            setSongs(songsList);
            return;
        }

        const filteredSongs = songsList.filter(song =>
            song.title.toLowerCase().includes(searchTerm) ||
            song.filename.toLowerCase().includes(searchTerm)
        );
        setSongs(filteredSongs);
    }, [songsList]);

    const clearSearch = () => {
        if (searchInputRef.current) {
            searchInputRef.current.value = '';
        }
        setSongs(songsList);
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
                setSongs(songsList);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        const handleConfirm = (event: KeyboardEvent) => {
            if (event.key === 'Enter' && document.activeElement === searchInputRef.current) {
                event.preventDefault();
                applySearchToSongs();
            }
        };

        window.addEventListener('keydown', handleConfirm);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keydown', handleConfirm);
        };
    }, [applySearchToSongs, songsList]);

    return <div>
        <h2>Songs</h2>
        <div>
            <input
                ref={ searchInputRef }
                placeholder="Search..."
                type="text"
                value={ searchTerm }
                onChange={ updateSearchTerm }
            />
            <button onClick={ applySearchToSongs }>Search</button>
            <button onClick={ clearSearch }>Clear</button>
        </div>
        <SongList
            albumsList={ albumsList }
            artistsList={ artistsList }
            initSongQueue={ initSongQueue }
            selectedAlbumIndex={ selectedAlbumIndex }
            selectedArtistIndex={ selectedArtistIndex }
            selectedSongIndex={ selectedSongIndex }
            setSelectedAlbumIndex={ setSelectedAlbumIndex }
            setSelectedArtistIndex={ setSelectedArtistIndex }
            songsList={ songs }
            songQueue={ songQueue }
        />
    </div>;
}
