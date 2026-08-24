import type { AudioControlsProps } from '../common/types';

export default function AudioControls(props: AudioControlsProps) {
    const { audioRef, loadedSong } = props;
    return <div>
        <audio controls ref={ audioRef }>
            <source src={ loadedSong || undefined } type="audio/mpeg" />
            Your browser does not support the audio element.
        </audio>
    </div>;
}
