# React WebRTC player for creekX

A React component that plays a live stream from your own [creekX](https://creekx.io) server over
WebRTC, using [`@creekx/web`](https://www.npmjs.com/package/@creekx/web).

You need a creekX server (Lite is free): <https://github.com/creekx-io/creekx-live-streaming-server>

1. Allow this page on your server: add `http://localhost:5173` to `CREEKX_LIVE_ORIGINS` in
   `/etc/creekx/creekx.env` (comma separated), then run `sudo creekx restart`.
2. Create a stream, start streaming from OBS, and turn on its watch link.
3. Run the example:

```bash
npm install
cp .env.example .env    # paste your watch link
npm run dev
```

Open http://localhost:5173. The caption shows whether it is playing over WebRTC or HLS.

A watch link lets anyone who has it watch. For private viewing, issue a play token on your server
and pass it as `code`.

Apache-2.0.
