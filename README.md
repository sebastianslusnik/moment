# Music Lab Player: Library update

Frontend-only, English-language player with modern SVG icons and device-local playlists.

## Install
1. Back up your existing GitHub Pages files.
2. Replace `player.html`, `player.js`, and `player.css` with these files.
3. Keep your current `admin.html` and its files unchanged.
4. `config.js` and `common.js` are included as compatible reference copies. If you have custom changes, retain your existing versions as long as they expose `catalog()`, `publicURL()`, `blank()`, `art()`, `node()`, `btn()`, `$()`, and `clock()`.
5. Upload to GitHub Pages and refresh the page without cache.

## Library
- Tap **Library** in the bottom navigation.
- Tap the square **+** tile to create a playlist.
- Give it a name and optionally choose a cover photo.
- Open it, search the catalog to add tracks, use the arrows to reorder, and use the trash icon to remove tracks.
- Edit or delete playlists from their page.

Playlist names, track IDs, order and compressed cover images are stored in your browser's `localStorage` under `music-lab-playlists-v1`. They are **not** uploaded to Cloudflare, synchronized across devices, or shared with other visitors. Clearing site data or changing browsers/devices can remove them. Browser storage quotas apply.

Tracks and artwork are still loaded from your existing R2 public catalog. This update does not change the admin UI or Cloudflare setup.
