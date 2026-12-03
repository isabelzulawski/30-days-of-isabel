# isabel.fm — refined miniature stereo

A separate refinement of Day 2. The original `day-02-player/` files are untouched.

Live experience: https://isabelzulawski.github.io/30-days-of-isabel/refined/isabel-fm/

Portfolio entry: https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-01

## What changed

- Retained the pink/chrome materials, flower, and early digital-player identity, while turning the two-window composition into a compact stereo.
- Added a decorative CD compartment, an explicit playlist-station tuner, tactile transport/preset controls, keyboard-friendly sliders, and responsive desktop/mobile layouts.
- Added nine **original procedural synth sketches** in three distinct stations: pink hour, blue hour, and amp glow. These are not Spotify recordings or artist imitations. A real Web Audio analyser drives the demo’s relative-level VU needle after volume and compression. The meter is not a calibrated physical VU instrument.
- Added Spotify presets for the requested ’70s, Lana Del Rey, and classic-rock selections. The Lana station uses **This Is Lana Del Rey**, not an unsupported automatic-radio endpoint. Stations are on-demand playlists, not broadcast radio. Tuning selects a playlist; pressing play sends it to the active Spotify device.
- Added optional imports of the signed-in user’s playlists (first 50) and manual playlist-link entry. The three curated presets remain available if playlist listing is restricted. User-added stations and heart bookmarks are browser-local preferences, not required portfolio content.
- Reworked connection setup, PKCE state checks, session refresh, rate/quota handling, stale-response cancellation, device capability checks, and disconnected recovery.

## Files and local preview

- `index.html`, `style.css`: the object and its responsive presentation.
- `app.mjs`: interface, source switching, transport state, tuner, queue, and connections.
- `audio.mjs`: original procedural demo audio, master volume, compressor, and analyser.
- `spotify.mjs`: OAuth PKCE and a Spotify Web API remote, with injectable request/storage adapters for tests.
- `stations.mjs`: demo compositions, verified preset playlist IDs, validation, and display helpers.
- `config.mjs`: public Client ID and optional additional curated stations. **Never add a Client Secret or access token.**
- `spotify-logo.svg`: unmodified official black Spotify logo, downloaded from Spotify’s branding asset pack for attribution.
- `preview.jpg`: screenshot of the completed interface, used in Refined Works.

Serve the repository root with `python3 -m http.server 8000` and open `/refined/isabel-fm/`. No build, npm packages, backend, or authentication is required for the demo.

## Spotify setup and limits

This is a **remote** for a running Spotify application / Spotify Connect device. It does not stream Spotify audio into Web Audio, use the Web Playback SDK, or download/analyze Spotify recordings. Demo audio stops when entering Spotify mode. The VU meter and disc are stationary in Spotify mode. Spotify artwork remains uncropped, unanimated, unobscured, and accompanied by an official Spotify attribution/link.

Register this exact production redirect URI in the owner’s Spotify developer app:

```text
https://isabelzulawski.github.io/30-days-of-isabel/refined/isabel-fm/
```

For local authentication, register the exact loopback URL used by your server, for example `http://127.0.0.1:8000/refined/isabel-fm/`. The connection dialog displays the current exact URI. A different path or explicit `index.html` needs its own exact registration. The included public Client ID comes from the original Day 2 project; its owner must add the refined URI before sign-in can succeed.

Playback requires Spotify Premium, appropriate app-user access, an active device, and the requested scopes. Development-mode restrictions may apply. Scopes: playback state/current item, playback control, private/collaborative playlist reading. No library-writing scope is requested; hearts only bookmark locally.

Authorization uses a random verifier/state with S256. The callback checks state, age, and redirect, then removes the authorization query from the URL. Access/refresh tokens remain in namespaced tab session storage; they are never committed, logged, included in links, or sent anywhere except Spotify’s token/API endpoints. Disconnect invalidates pending requests and removes local session credentials. Public Client IDs and optional playlist preferences can be stored separately in local storage, with storage-denied fallbacks.

Supported controls: play/pause, previous/next, seeking, repeat-track, and volume where the active device supports them. Capability flags disable unsupported controls. Playlist tuning sends a `context_uri`; current track metadata remains the device’s actual track. The displayed queue is read-only in Spotify order. A successful control request is followed by a state refresh rather than being treated as proof that playback has already changed.

## Verified preset sources and API references

- [All Out 70s](https://open.spotify.com/playlist/37i9dQZF1DWTJ7xPn4vNaz)
- [This Is Lana Del Rey](https://open.spotify.com/playlist/37i9dQZF1DZ06evNZVVBPG)
- [Rock Classics](https://open.spotify.com/playlist/37i9dQZF1DWXRqgorJj26U)
- [Spotify PKCE](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow)
- [Playback/context URI](https://developer.spotify.com/documentation/web-api/reference/start-a-users-playback)
- [Volume](https://developer.spotify.com/documentation/web-api/reference/set-volume-for-users-playback)
- [Current user’s playlists](https://developer.spotify.com/documentation/web-api/reference/get-a-list-of-current-users-playlists)
- [Artwork and attribution](https://developer.spotify.com/documentation/design)
- [Development mode](https://developer.spotify.com/documentation/web-api/concepts/quota-modes)
- [July 2026 quota updates](https://developer.spotify.com/blog/2026-07-23-web-api-quota-updates)

## Validation and remaining live-account check

Run from the repository root:

```sh
node --test refined/isabel-fm/player.test.mjs
node scripts/check-portfolio.cjs
node scripts/check-refined.cjs
```

The player tests use mocked Spotify responses to cover PKCE/state verification, successful callback exchange, single-flight refresh, 401 recovery, 403/404/network errors, 429 cooldowns and quota errors, no-content responses, context playback, disconnect races, denied storage, station validation, audio cancellation, and analyser-driven relative levels.

Browser QA covers original demo playback/pause, mute, station/track selection, seeking, repeat/bookmark controls, disconnected Spotify setup/recovery, preset destinations, mobile overflow, and portfolio links. **Authenticated playback has not been exercised against a real account.** The owner must register the production callback and test with an allowed Premium user and an active device. The demo and playlist links work independently of that setup.

### Browser connection compatibility

The default fetch is explicitly bound to the browser global, so host APIs that require a Window receiver do not receive the SpotifyRemote instance instead. Browser invocation failures are distinguished from network failures. Reload and start a fresh sign-in after a failed callback; the one-time verifier from that attempt has already been cleared. Network filters and browser privacy tools can still block Spotify requests. No tokens or secrets are included in error messages.
