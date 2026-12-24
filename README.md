# Febbox Token Extractor

A browser extension that shows the Febbox token (the `ui` cookie) so it can be copied. Works with febcloud.com and febbox.com. No data is sent anywhere.

## Install

Download the ZIP from the latest [release](https://github.com/Myst1cX/febbox-token-extractor/releases) and unzip it.

**Chrome, Edge and other Chromium browsers (MV3 ZIP)**

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.

**Firefox 142 or newer (MV2 ZIP)**

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on**.
3. Select `manifest.json` in the unzipped folder.

Firefox removes temporary add-ons when it restarts.

## Get a token

1. Go to [febcloud.com](https://www.febcloud.com/) and log in with Google.
2. Open the extension and click **Get Token**.
3. Click **Copy**.
4. Close the tab, but do **not** log out.

## Manual method

1. Go to [febcloud.com](https://www.febcloud.com/) and log in with Google.
2. Open DevTools (F12).
3. Go to **Application** → **Cookies** (**Storage** in Firefox).
4. Copy the value of the `ui` cookie.
5. Close the tab, but do **not** log out.

## Old or invalid token

1. Open the extension and click **Delete Cookie**.
2. Log in to febcloud.com again.
3. Click **Get Token** and check the issue date.

The token gives access to the account, so do not share it.
