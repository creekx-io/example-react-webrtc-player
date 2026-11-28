import { createPlayer } from '@creekx/web';
import { useEffect, useRef, useState } from 'react';

/** Plays a creekX stream over WebRTC; the player moves to HLS by itself if WebRTC cannot connect. */
export function CreekXPlayer({ server, stream, code }) {
  const video = useRef(null);
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    const player = createPlayer({
      server,
      stream,
      code,
      video: video.current,
      onState: (state, detail) => setStatus(`${state} (${detail.mode})`),
    });
    return () => player.stop();
  }, [server, stream, code]);

  return (
    <figure>
      <video ref={video} muted autoPlay playsInline controls style={{ width: '100%' }} />
      <figcaption>{status}</figcaption>
    </figure>
  );
}
