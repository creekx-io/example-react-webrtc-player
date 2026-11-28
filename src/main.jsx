import { createRoot } from 'react-dom/client';
import { CreekXPlayer } from './CreekXPlayer.jsx';

// From the stream's watch link: <server>/watch/<stream>/<code>
const link = import.meta.env.VITE_WATCH_LINK;
const match = link && /^(.*)\/watch\/([^/]+)\/([^/?#]+)$/.exec(link);

createRoot(document.getElementById('root')).render(
  match ? (
    <CreekXPlayer server={match[1]} stream={match[2]} code={match[3]} />
  ) : (
    <p>Put your watch link in .env as VITE_WATCH_LINK, then restart.</p>
  ),
);
