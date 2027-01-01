Music Lab English Edition safe Library add-on

Do NOT replace admin.js, common.js, player.js or existing CSS.
In player.html, add before </head>:
<link rel="stylesheet" href="music-library-addon.css">
Before </body>, AFTER the existing scripts:
<script src="music-library-addon.js"></script>

Upload the two add-on files beside player.html. Refresh GitHub Pages. Library appears as a floating button. It intentionally does not replace the existing bottom navigation, to avoid breaking the English Edition. The new playlist form supports searching/adding/reordering songs before the first save. Covers and lists stay in localStorage on that browser.
