Happy Birthday — static demo site

Files:
- index.html — main page. Open in browser to preview.
- styles.css — styling and confetti visuals.
- script.js — interactions: name input, confetti, simple share.

Usage

1. Open `index.html` in a browser (double-click or `File -> Open`).
2. Type a name and press Enter or click "Celebrate 🎉" to trigger confetti.
3. Use the Share link to copy a URL with the name in the hash (e.g. `index.html#Alex`).

Next steps (suggestions)
- Add a `party.mp3` and an audio play button for background music.
- Replace the confetti with canvas-based particles for better performance on older devices.
- Customize colors and fonts in `styles.css`.

Adding photos and messages

- Use the "Add photo" control to upload a local image; it will show a preview.
- Type a short personal message into the text area — it is saved to `sessionStorage` for this demo.

If you'd like, I can add example images into an `images/` folder or implement sharing that embeds the message and image into the URL.

Background video

- Drop a `background.mp4` file into the `happy-birthday-site/` folder (or set a remote URL inside the `index.html` `<source>` element).
- The video auto-plays, loops, and is muted by default (browser autoplay requires muted playback). Use the controls at bottom-right to Pause/Play, Mute/Unmute, and change playback speed.
- Keyboard shortcuts: Space toggles play/pause, `M` toggles mute, `C` triggers confetti.

Additional interactive controls

- `Sparkle` — toggles automatic small confetti bursts every ~1.6s; useful for continuous celebration.
- `Pulse` — quick card pulse animation and confetti burst for a focused highlight.
- `Fullscreen` — toggles browser fullscreen for an immersive view.

Tips

- If autoplay doesn't start on some browsers, press `Play` once; the page will then allow subsequent automatic playback.
- For best results pair the background video with a short, muted clip and keep file size small (under a few MB).

Age trigger

- Enter `26` in the Age field to trigger a full celebration: background video will attempt to play (and be unmuted), a large confetti shower will run, the card pulses, and a short automatic sparkle sequence is triggered.
- Entering a value less than `26` will display "You entered the wrong age." and will pause the background video for this demo.

Simplified input

- This demo only requires the `Age` input. Type `26` to trigger the full celebration (large greeting, confetti, pulse, and video play attempt). Any value less than `26` will show the "You entered the wrong age." message.

Game page

- After the celebration (age `26`) a `Play Game` button appears. Click it to open a simple mini-game where you walk to collect a star using left/right arrows (or A/D). Collecting the star shows a success message.


Notes

- For best performance use a short, optimized MP4 (H.264) or a compressed WebM. If you want, I can add an `images/` folder and include a fallback animated GIF for environments that block video.

