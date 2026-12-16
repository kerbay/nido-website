# Nido Website

Static Turkish and English site for GitHub Pages. No build process or external assets.

## Before publishing
1. Open `assets/config.js` and set `supportEmail` to a real, monitored address that you agree to publish. It appears on the privacy, support and terms pages in both languages.
2. Verify legal identity and applicable privacy obligations (including KVKK/GDPR if applicable), contact and retention practices, and the actual release build's data handling. The privacy policy is a draft based on inspected Nido code; it is not a complete legal compliance audit. Confirm no unreviewed analytics, cloud sync or SDKs are included. If CloudKit is enabled in the shipping build, update the storage section.
3. Confirm the in-app Privacy Policy matches the website. The paywall currently has an internal short privacy text and an Apple EULA link; add a link to the published policy, including a readily accessible link outside the paywall as well.

## Publish on GitHub Pages
- Create a separate **public** repository `kerbay/nido-website` (do not make the app's private repository public).
- Upload the contents of this folder, including `assets`, `en`, and `.nojekyll` to the root of `main`.
- Settings > Pages > Build and deployment > Deploy from a branch > `main` > `/ (root)` > Save.
- Verify the Pages deployment and open the URLs before adding them in App Store Connect.

Expected URLs (not live until deployed):

| Field | Turkish | English (US) |
|---|---|---|
| Privacy Policy URL | https://kerbay.github.io/nido-website/privacy.html | https://kerbay.github.io/nido-website/en/privacy.html |
| Support URL | https://kerbay.github.io/nido-website/support.html | https://kerbay.github.io/nido-website/en/support.html |
| Marketing URL (optional) | https://kerbay.github.io/nido-website/ | https://kerbay.github.io/nido-website/en/ |
| Terms page | https://kerbay.github.io/nido-website/terms.html | https://kerbay.github.io/nido-website/en/terms.html |

Apple Standard EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/

Local preview: open `index.html` directly, or `python3 -m http.server 8080` from this folder.
