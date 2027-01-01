# Music Lab: English UI and Modern Admin Dashboard

## Setup (no backend or terminal)
1. Upload all files to the same GitHub Pages directory, replacing the previous files. Older theme-v5/v6 files are no longer needed.
2. The `config.js` file already contains your previously supplied public R2 development URL. Update it only if that URL has changed.
3. Your R2 bucket CORS policy must allow your website origin, plus GET, PUT, DELETE, HEAD, and the Content-Type request header.
4. Open `admin.html`, select **Connection**, and enter your Cloudflare Account ID, bucket name, Access Key ID, and Secret Access Key.
5. Manage artists, albums, tracks, and artwork. The player reads the existing `catalog.json` in R2.

## What's new
- All user-facing UI text in English.
- Modern responsive dark admin dashboard with sidebar, statistics, recent uploads, and search.
- Modal editors for artist, album, and track details and artwork.
- Compatible with existing `catalog.json` structure (`artists`, `albums`, `tracks`, `imageKey`, `coverKey`, `createdAt`).
- The player retains natural artwork-based backgrounds, near-black default theme, and full-screen playback.

## Important limitations
- The R2 public development URL makes the catalog, images, and audio publicly accessible. This is not a private deployment.
- The browser handles your R2 secret key. Use this admin only in a trusted personal testing environment.
- Concurrent admin edits can overwrite the shared JSON catalog. Back up `catalog.json` before major changes.
- Audio uploads are capped at 100 MiB and image uploads at 10 MiB. Deletion is permanent.
- Not tested end-to-end against your live Cloudflare account.
