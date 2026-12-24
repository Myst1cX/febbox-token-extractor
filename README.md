# Febbox Token Extractor

A browser extension that displays your Febbox session token (the `ui` cookie) so you can copy it.   
It supports febcloud.com and febbox.com, and sends no data anywhere.    

## Installation

Download the file for your browser from the [latest release](https://github.com/Myst1cX/febbox-token-extractor/releases/latest).

| Browser | File | Installation |
| --- | --- | --- |
| Firefox 142 or newer | `mv2` signed `.xpi` | Permanent |
| Firefox 142 or newer | `mv2` `.zip` | Removed when Firefox restarts |
| Chrome, Edge and other Chromium browsers | `mv3` `.zip` | Permanent |

### Firefox (signed XPI, recommended)

1. Open `about:addons`.
2. Click the gear icon and select **Install Add-on From File**.
3. Choose the downloaded `.xpi` file and click **Add**.

### Firefox (temporary)

1. Unzip the downloaded file.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and select `manifest.json`.

### Chromium browsers

1. Unzip the downloaded file.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.

## Usage

1. Log in at [febcloud.com](https://www.febcloud.com/) with Google.
2. Open the extension and click **Get Token**.
3. Click **Copy**.
4. Close the tab without logging out.

## Manual method

1. Log in at [febcloud.com](https://www.febcloud.com/) with Google.
2. Open DevTools (F12).
3. Go to **Application** (**Storage** in Firefox), then **Cookies**.
4. Copy the value of the `ui` cookie.
5. Close the tab without logging out.

## Troubleshooting

If your token no longer works:

1. Open the extension on febcloud.com and click **Delete Cookie**.
2. Refresh the page and log in to Febbox again. 
3. Click **Get Token** and check that the issue date is current.

Your token grants access to your account. Do not share it.
