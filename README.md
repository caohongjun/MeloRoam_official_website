# MeloRoam official website

A responsive static landing page for MeloRoam, a personal offline music player for iPhone. No build step, runtime dependencies, remote fonts, advertising or analytics.

## Preview
```sh
python3 -m http.server 8080
```
Open http://localhost:8080.

## Before launch
- Set the verified App Store product URL in `config.js`. Until then, the download button opens a Coming soon dialog. No Android release is advertised.
- The landing page uses illustrative CSS album art and UI previews, not actual screenshots. Replace with final screenshots if desired.
- Confirm the release implements the advertised one-time Pro unlock and has no ads or subscriptions.
- The privacy policy covers the optional Deezer/TheAudioDB artist lookup still present in the upstream app. If it is removed as planned, remove that paragraph and verify no network requests remain; if retained, verify commercial API permissions, actual data flow and store privacy disclosures before launch.
- Review policies against the shipping app, hosting provider, distribution regions and applicable consumer law. The operator and support email match the existing BetweenHugs website.
- Retain the app's upstream MIT license and notices; this site does not replace in-app notices.

## Deploy
Publish the root folder with GitHub Pages (Settings → Pages → Deploy from a branch → main / root), or another static host. No build command is needed. All internal paths are relative and work under a repository subpath.

## Pages
- index.html: landing page
- privacy.html: Privacy Policy
- terms.html: User Agreement / Terms of Service
- support.html: support and local data removal instructions
- styles.css, config.js, script.js: shared site assets
