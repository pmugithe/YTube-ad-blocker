# YouTube Ad Filter

A local Chrome Manifest V3 extension. It blocks selected YouTube-initiated ad requests, hides recognized promoted placements on desktop YouTube, and clicks the player's visible Skip button when a skippable ad offers one.

## Install in Chrome

1. Extract the ZIP if you downloaded one.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the `extension/` directory that contains `manifest.json`.
4. Pin **YouTube Ad Filter** from Chrome's puzzle-piece menu and refresh any open YouTube tabs.
5. Use the toolbar popup to pause or resume filtering. Refresh YouTube after pausing to retry previously blocked requests.

Keep the unpacked directory on disk. After changing the extension files, click **Reload** on its card in Chrome and refresh your YouTube tabs. The unpacked extension runs in Chrome 122 or newer without Java or a Grails server.

## Develop the filter policy

Use JDK 17 or newer. The Groovy source in `src/main/groovy/adblock/FilterPolicy.groovy` defines the network filters, cosmetic selectors, and extension manifest. `ExportExtension.groovy` writes the browser assets. The JavaScript implements the popup, preference synchronization, and the interaction with YouTube's Skip button.

```sh
./gradlew exportExtension
./gradlew bootRun
curl http://127.0.0.1:8080/api/policy
```

Use `gradlew.bat` on Windows. Grails exposes the same policy for local inspection. The extension uses bundled rules and stores its setting in Chrome. It sends no telemetry or browsing data to a backend.

## Coverage

In-stream ads without a Skip button and ads delivered in the same stream as the video can still play. YouTube can change its ad endpoints, page markup, and player behavior. The filter leaves video URLs, media playback settings, and the regular player controls alone.
