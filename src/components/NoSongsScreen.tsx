import { useState } from 'react';
import { NoSongsScreenProps } from '../common/types';

function bytesToBase64(bytes: Uint8Array) {
    const chunkSize = 0x8000; // 32KB chunks
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

export default function NoSongsScreen(props: NoSongsScreenProps) {
    const { setSongsList, setAlbumsList, setArtistsList, setOpenedDir } = props;

    const [isLoading, setIsLoading] = useState(false);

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
        const { dir, files } = await electron.openDir();
        setIsLoading(true);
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

    return <div>
        { ! isLoading && <div>
            <button onClick={ openFolder }>Open Folder</button>
            <button onClick={ importData }>Import Data</button>
        </div> }
        { isLoading && <p>Loading...</p> }
    </div>;
}