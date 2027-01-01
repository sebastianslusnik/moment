Music Lab English Edition - SAFE icon + centered Library patch

Prerequisite: working English Edition + music-library-addon.js and music-library-addon.css already installed.
Do not replace any existing files.

Upload music-player-icons-v8.css and music-player-icons-v8.js next to player.html.
Add BEFORE </head> in player.html:
<link rel="stylesheet" href="music-player-icons-v8.css">
Add BEFORE </body>, AFTER music-library-addon.js:
<script src="music-player-icons-v8.js"></script>

The patch attempts to find the existing bottom navigation and moves the existing Library button to the center between Artists and Search. It retains its click handler and all playlist data. It updates icon styling without changing admin.js, common.js, or player.js. If the English Edition uses different navigation selectors, the floating Library button remains usable.
