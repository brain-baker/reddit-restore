# Reddit Restore

<a href="https://jmcrafter26.github.io/badges/cozy/?search=fmhy"><img alt="Fmhy" src="https://cdn.jsdelivr.net/gh/JMcrafter26/badges@main/src/assets/available/fmhy/cozy.svg"></a>

Reddit Restore is a userscript that brings deleted or removed Reddit content back into the thread you are already reading: post text, comments, usernames, avatars, images, galleries, GIFs, and videos.

It reads public archives (Arctic Shift first, PullPush fallback) and rebuilds missing content in place, keeping the thread's real nesting and Reddit's native look.

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/), or [Greasemonkey](https://www.greasespot.net/).
2. Install from GreasyFork: [Reddit Restore](https://greasyfork.org/en/scripts/585120-reddit-restore).
3. Open any Reddit thread. A small status pill appears at the bottom while the script scans.

To install manually, open `reddit-restore.user.js` in this repository and add it to your userscript manager.

## What it restores

- Deleted or removed post titles, text, and media
- Deleted or removed comments in their original tree position
- Archived usernames and avatars
- Reddit images, galleries, GIFs, videos, and source links
- Redgifs embeds with fallback links

If media is gone from its original host, the script shows the archived source link or a missing-media notice instead of a broken block.

## How it works

- Finds deleted or removed placeholders in the live thread.
- Fetches the archived post and comment tree from Arctic Shift; falls back to PullPush.
- Rebuilds only the missing comments, matches native nesting, and deduplicates by thing ID.
- Caches results locally for six hours. Shift-click the status pill to clear the cache and rescan.
- Works on new Reddit (`www`, `new`, `sh`) and old Reddit.

There is no account, Reddit API key, or tracking. Requests go only to the archive and media hosts listed in the userscript metadata.

## Screenshots

Restored content gets a red border and a `↺` badge. Everything else stays native to the Reddit UI you are using.

### New Reddit

![Before and after: Reddit Restore restoring deleted comments on new Reddit](screenshots/new-reddit.png)

### Old Reddit

![Before and after: Reddit Restore restoring deleted comments on old Reddit](screenshots/old-reddit.png)

## Status pill

- `✓` means content was restored.
- `…` means the script is still scanning.
- `!` means nothing was found, the archive is unavailable, or some media failed.
- Hover the pill for a one-line summary (for example, `20 restored`).
- Click the pill to switch between restored and original view.
- Shift-click the pill to clear the cache and rescan.

## Limitations

- Only content that exists in public archives can be restored.
- Archives can lag or miss very recent removals. Retry later or shift-click to rescan.
- Some media is gone from the original host. The script links to the archived source when possible.
- Reddit layout changes can affect rendering. Open an issue with the thread link if something looks wrong.

## Troubleshooting

- Nothing restored? Check the status pill, reload the page, or shift-click to clear the cache.
- Using old Reddit? Make sure the URL is `old.reddit.com`.
- A comment appears in the wrong place? Open an issue with the comment permalink and a screenshot.
- Include browser console errors if the status pill shows a failure.

## Development

The userscript is a single file. History is in [`changelog.md`](changelog.md).

## License

MIT. See [LICENSE](LICENSE).
