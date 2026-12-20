# MeloRoam official website

Static, responsive HTML/CSS/JS website for the private iPhone music player. No framework, build step, CDN fonts, analytics, ads or remote images.

## Preview

Run `python3 -m http.server 8080` in this repository and visit http://localhost:8080. Or open index.html directly.

## Deploy

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). Alternatively use any static host. All internal links are relative and work under a project-site subpath.

## Before release

- Set the actual App Store listing URL in config.js; until then the button shows Coming soon. Do not invent an App Store ID.
- Replace the clearly labelled illustrative CSS phone previews with final screenshots after the app redesign is complete. The artwork is original CSS geometry, not real album covers. The icon is reused from the MeloRoam app repository.
- Review privacy.html against the exact shipped app. As of Dec 7, 2026 the app repo still has optional Deezer/TheAudioDB artist lookups. The policy describes versions with and without them; remove the lookup paragraphs and provider links once the released app removes that functionality. Verify provider rights if any lookup remains.
- Verify StoreKit non-consumable Pro purchase and restore/refund behavior matches terms.html, and the actual store privacy disclosure matches the app. No invented price or system minimum is shown on the website.
- Review applicable consumer, privacy and seller-disclosure rules for selected markets. Operator and email retained from BetweenHugs. No inherited Europe exclusion or 16+ gate is assumed for this unrelated offline player.

## Google Drive OAuth scope justification

Scope `https://www.googleapis.com/auth/drive.readonly` · [Privacy policy](https://caohongjun.github.io/MeloRoam_official_website/privacy.html#google-drive) · [Google Drive scope reference](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)

MeloRoam is an offline music player for iPhone. When users connect Google Drive, they can browse nested artist and album folders, select tracks across folders and import them in one batch. The app uses drive.readonly to list each folder the user opens, filter entries on the device and download only the selected audio files. With drive.file, users can share existing files through Google Picker, but MeloRoam cannot list folders and tracks that have not yet been shared with it. Its built-in browser needs those listings before users can choose tracks. Metadata-only access would not allow downloads. MeloRoam reads the account display name and email address to identify the connected account. Tokens and account details stay in the iOS Keychain. Audio goes directly from Drive to the iPhone. MeloRoam never modifies, deletes or shares files in Drive.

## Pages

- index.html — product landing page
- privacy.html — Privacy Policy (effective December 20, 2026)
- terms.html — Terms of Service (effective December 7, 2026)
- styles.css — shared responsive styles
- config.js / script.js — download link and fallback
- assets/icon.svg — current app icon

Support: caohongjun666@gmail.com
