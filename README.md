# Poonam & Rishikesh — Wedding Invitation

Wedding: 18 January 2027, 5:30 PM, Charghara, Karmatar, Jamtara.

This ZIP contains the complete portable static website from the latest deployed version (30 December 2026). It requires no package installation or build step. The contents of this ZIP should be extracted directly into your repository root.

## Preview locally

From the extracted directory, run:

    python3 -m http.server 8000

Open http://localhost:8000 in a browser. Tap **Tap to Open** to start a randomly selected song. Browsers require a user interaction for audio.

## Deploy to GitHub Pages

1. Create a repository (or use your intended invitation repository).
2. Extract all files from this ZIP into the repository root and commit them to the main branch.
3. Open repository Settings > Pages.
4. Select Deploy from a branch, main, / (root), then Save.
5. Once the deployment is complete, open the generated Pages URL.

## What's included

- index.html — complete invitation (images and songs load from the files beside it, so keep them together)
- style.css, opening.css — layout and animation
- festive.css, festive.js — arches, mandalas, marigold toran, the seven pheras, palace doors and the moonlit finale
- guest-links.html — makes links that open with a guest's name on the envelope, e.g. `/#for=Sharma%20Family`
- site.js, opening.js — countdown, navigation, language, film and randomized music controls
- wedding-song-20.mp3, wedding-song-22.mp3, wedding-song-23.mp3 — the three user-uploaded audio tracks, optimized for web playback, full-length
- SaveTheDate.mp4 — save-the-date film with the dancing couple (28 seconds, upright, for WhatsApp too)
- Invitation.mp4 — the first save-the-date film, kept but no longer shown
- dance-*.mp4, dance-*.webp, flower-*.webp — the card that dances: Mehendi, Haldi and Wedding
- walk-bride.webp, walk-groom.webp — the couple walking the seven pheras
- WebP illustrations and local font files, with font licenses
- Wedding.ics — calendar events
- .nojekyll — prevents GitHub Pages from processing this static website

The archive excludes internal hosting configuration, account credentials, and Git history. It is ready for any ordinary static web host. Keep all the included files together. Make sure you have the necessary rights before publishing the uploaded music to a public website.
