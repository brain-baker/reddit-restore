# Changelog

## v2.1

Old Reddit and "show more replies" fix release.

- Fixed old-Reddit deleted comments never being restored: a deleted comment loses `id`, `data-fullname` and `data-type`, leaving only `data-permalink`; the comment index and id lookup now read the id from that permalink. Deleted comments are selected by `.thing.comment` instead of requiring `id^="thing_t1_"`.
- Fixed old-Reddit posts whose author is a bare `<span>[deleted]</span>` (no `.author` link) being treated as healthy, which skipped the post archive fetch and left the body and gallery unrestored. The tagline now requires the bracketed `[deleted]`/`[removed]` marker, so a real user named `deleted` or `deleted_user` is not mistaken for a deletion.
- Fixed old-Reddit restored comment bodies leaving the native `[removed]` text visible: the body is inserted after `.entry > .usertext` (not inside `.grayed`), and the native placeholder is hidden in restored view.
- Fixed archive trees with a `more` node whose `children` list is shorter than its `count` being marked complete; the scan now stays open so a retry can fill the gap.
- Reworked "show more replies": comments hidden behind the row are never injected, because Reddit is hiding them, not deleting them. The row stays visible and native. Expanding it restores deleted placeholders in place, then a delayed deep pass adds only archived comments that are still missing once Reddit has rendered the branch.
- Hardened that gate: a row wrapped inside an actions element is still recognized, today's `<faceplate-partial><button>N more replies</button>` loader is recognized as well as the older custom element, the check uses the archived parent even when the depth cap moves the visual target, a short loading window after the click prevents a ghost appearing while Reddit renders, and only a real `continue this thread` navigation link is exempted (an inline loader whose text mentions it is not).
- Fixed the row's detached elbow: the parent threadline now ends at the last child that draws an elbow, including the "more replies" row, and the gutter mask that covered the row's connector has been removed. "Continue this thread" navigates away and no longer blocks restoration.
- Orphaned comments now honor their retry cooldown instead of being retried on every pass.
- Restored posts and comments keep their distinct restore look: the red/orange left border, tinted background, `↺` label and badge are back.
- Added DOM tests for the real old-Reddit deleted-comment markup (no id/fullname, bare `[deleted]` author, slugless permalink), complete and partial archives behind "show more replies" (nothing is injected until the row expands), two independent rows that must each be expanded, a row wrapped in an actions element, a row under one comment that must not suppress restoration in a sibling, the native row elbow and the re-marked line end after expansion, and the restored styling on both new and old Reddit.
- Fixed the first deep scan being skipped when Reddit's rendered and declared comment counts agreed, and added a bounded automatic retry when the archive responds with a partial thread. A manual rescan now also clears the failed-request cache, the in-memory post/archive and the stored cache, and still runs when a pass is already in flight.
- Fixed duplicate comments after SPA navigation: every pass carries a generation token, stale awaits return before touching the new post, and restored nodes are removed with the previous post's splice records instead of only nodes tagged with its id. A pass that runs before Reddit has mounted the new post now waits for it rather than writing the next post's archive into the old DOM.
- Fixed duplicate media on posts: restored body images (which have no layout yet) and native lazy `data-src`/`srcset` images now count as already present, so the media block no longer adds a second copy.
- Fixed Redgifs duplicating its player when two scheduled runs raced, and a failing Redgifs poster no longer replaces the whole embed before the video resolves.
- Fixed media error handlers being attached to the whole native thread (avatars and native images); they now apply only to restored subtrees.
- Fixed deleted post titles not restoring: the `post-title` attribute Reddit renders from is now detected and restored, an empty title element is treated as missing, and only one title element is rewritten per pass.
- Fixed restored titles/authors re-applying while original view is active or leaking into the next post. Attribute-only restorations (`shreddit-post[author]`, `shreddit-comment[author]`) are recorded in the view toggle too.
- Fixed restored replies staying hidden under an expanded parent: `collapsed="false"` is no longer treated as collapsed.
- Fixed threadlines ending at a "more replies" affordance instead of the last real reply, and parent line/strip lookups no longer pick up a nested reply's own threadline.
- Fixed `/api/info.json` probing (Reddit wraps the result in `data.children`) and archived comments being filtered as "still live" because Reddit's `more` batch ids were counted as rendered. Deleted/removed stubs now answer "not present" so they can be restored.
- Improved deduplication: a duplicate subtree's still-connected descendants are re-pointed to the surviving copy instead of leaving a tracked ghost inside a removed duplicate, and restored-body bookkeeping looks at the recorded owner before deciding a body is gone.
- Fixed comments being given up permanently when their direct parent was missing from a partial archive; they now attach to the nearest archived ancestor or stay retryable.
- Fixed status-pill counts double-counting restored comment authors.
- Fixed navigation handling: history writes with no post id no longer wipe the thread, leaving and returning to a post triggers a clean rebuild, and pending navigation retries are tracked and cleared.
- Cleared the threadline intersection/resize observers and other per-post caches so a long browsing session does not retain every visited comment.
- Fixed a partial or empty archive response being cached by the JSON layer for 30 minutes: the automatic scan retry replayed the same incomplete payload and never contacted the archive again. Incomplete responses are now evicted from that cache so a retry can actually improve the thread.
- Fixed a redundant restored-media block with only a "links" list. The link list was built from every media candidate instead of the ones this pass actually restored, so a post whose media was already on the page still got an extra block.
- Added a Chrome-driven DOM test harness under `test/` (see `test/README.md`). It runs the real userscript against synthetic new- and old-Reddit threads with mocked archives, covering restoration, injection, deduplication, media, the partial-archive retry, the original/restored toggle and SPA navigation. Run it with `node test/run.mjs`.

## v2.0

Reddit Restore 2.0 is a ground-up rewrite of the restoration engine.

- Restores deleted or removed posts, comments, usernames, avatars, and media in place on new and old Reddit.
- Rebuilds the archived comment tree with native nesting and no duplicate restorations.
- Matches desktop Reddit's threadlines: a parent's line ends at the last restored reply's elbow, and the click strip below that elbow collapses the restored reply, not its parent.
- Keeps old Reddit's native look: no avatars, karma icons, or new-UI controls inside restored comments.
- Uses Arctic Shift first and PullPush fallback, with live-thread JSON and deleted-stub support.
- Restores images, galleries, GIFs, videos, Redgifs, and missing-media source links.
- Lazy archive loading, request coalescing, a local cache, and viewport-scoped layout work keep large threads responsive.
- Adds rate-limit and verification resilience, a failure-safe status pill, and a restored/original view toggle.
- Removes arbitrary comment limits and filler placeholders.
- Restores `[deleted by user]` and `[removed by moderator]` post titles, including after internal Reddit navigation.
- Shift-clicking the status pill now clears the cached post and archive before rescanning.

## v1.8

- Fixed redundant post text body and media restoration when only the author's account/username is deleted but the post contents themselves are still active and visible.
- Fixed missing/restored comment collapsing behavior on New Reddit by wrapping them in custom collapsible elements with a tagline, a collapse/expand toggle button `[-]` / `[+]`, and nested replies container.
- Fixed collapsed comment visibility on Old Reddit by hiding only the restored comment body when collapsed, keeping the tagline and expander button visible and clickable.
- Optimized New Reddit child comment collapse performance by removing heavy event listeners, shadow DOM queries, and recursive DOM parent-traversal, relying instead on highly efficient native CSS selectors (`shreddit-comment[collapsed="true"]`) to hide nested child replies instantly.
- Fixed duplicate media previews inside posts and comments by using a `DOMParser`-based approach inside `addLinkMediaPreviews` to detect and filter out already-rendered media URLs.
- Fixed width overflow issues on both Old and New Reddit by setting `max-width: 100% !important`, adding horizontal scroll wrapper capabilities (`overflow-x: auto`) for large tables, and enforcing wrapping using `word-break: break-word`.
- Fixed child replies positioning on New Reddit by increasing the reply indentation (`margin-left: 44px`) to match native Reddit indentation aesthetics.

## v1.7

- Fixed false positive post restoration by targeting specific post notice/alert elements for removal detection instead of evaluating the entire page/post text content.
- Fixed link-only post restoration (such as Redgifs or media link posts) on New Reddit by extracting the post's text content, subtracting title and body text, and checking the remaining text for removal keywords (this supports warning banners inside shadow DOM elements).
- Fixed collapse logic on New Reddit by hiding injected restored comments whenever an ancestor comment thread container is closed (using `shreddit-comment[collapsed="true"]` selector), and removed the overly generic `[collapsed="true"]` selector that incorrectly hid restored comments when unrelated layout elements (like the sidebar drawer) were collapsed.
- Restored the comment tree insertion behavior for missing/lost comments on New Reddit from the previous working version, ensuring correct nested slot container rendering for deleted/shadowbanned comments.

## v1.6

- Standardized restored container design using a premium Red themed border (#ff453a) and background for all posts, comments, and replies.
- Fixed comment restoration match on Old Reddit by removing redundant DOM parent ID matching for native placeholders, resolving the missing parent comment restoration bug.
- Renamed the main IIFE function to `RedditRestoredV1` for codebase consistency.
- Fixed post text/gallery/media restoration on Old Reddit for posts deleted by user by adding `em.author` tag support and matching text indicators to prevent exit-early logic, and ensured restored post divs are not hidden by Old Reddit's native expando CSS.
- Fixed media/source link restoration on New Reddit for removed/deleted posts by bypassing layout visibility checks when the post is deleted.
- Integrated a fallback that fetches the official Reddit JSON structure to locate deleted comment IDs, resolving the search index delay for recently deleted comments on both Old and New Reddit.
- Restructured missing comment layout and nesting on New Reddit using custom styled containers that shift child replies 32px right, complete with native-looking vertical thread lines.
- Fixed positioning of the final/last reply in threads on both Old and New Reddit, ensuring they restore in their correct nested positions.
- Restored comment positioning: appends inside the native warning elements on New Reddit rather than replacing them, keeping the native "deleted/removed" notice visible.
- Restored media size constraints: restricted post media images/videos to max-width/max-height preview limits with a click-to-open original link.
- Fixed comment text color in dark mode to guarantee readability.
- Fixed querySelector string formatting spaces which caused crashes on Old Reddit.
- Fixed Old Reddit child comment restoration by improving tag ID parsing and adding the `noncollapsed` class.
- Added force cache bypass: Shift-clicking the status indicator now clears the local thread cache immediately.

## v1.5

- Improved restore reliability
- Improved old Reddit support
- Improved media and Redgifs fallback handling
- Added missing media notices
- Improved local cache/rescan behavior