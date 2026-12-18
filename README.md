# OKV Messenger

A small message board that sits on top of every window on the clinic's computers, so Practice Principal, Clinical Team, Reception and everyone else can pass messages to each other.

- **Collapsed**, it's just the OKV logo, half tucked into the left or right edge of the screen so it stays out of the way (or floating free, if you've pulled it out). A red badge shows how many new messages there are for you, and a pulsing ring means one is urgent.
- **Expanded**, it's the message board: every message from every department, newest at the bottom.

There is no server and no internet requirement. Every computer keeps its own complete copy of the message history and shares it directly with the other computers on the clinic network.

## Using it

| To… | Do this |
| --- | --- |
| Open the board | Click the logo |
| Move the logo up or down the screen edge | Drag it up or down. It stays docked and remembers the height |
| Pull the logo off the edge | Drag it well away from the edge (about 80 px). It then floats wherever you drop it, and remembers where |
| Dock the logo again | Drop it within about 30 px of the left or right edge (it glows while you're close enough), or right-click the tray icon and choose **Put the icon back on the side of the screen** |
| Move the open board | Drag it by its top bar. If the logo is docked it goes back to its dock when you close the board; a floating logo moves with the board to the nearest corner |
| Resize the open board | Drag any edge or corner. It remembers the size you choose (smallest allowed is 340 × 440) |
| Minimise back to the logo | Click **—** or press **Esc** |
| Send | Type and press **Enter** (**Shift+Enter** for a new line) |
| Send a GIF | Paste one (Ctrl+V, or pick one in the Windows emoji panel with Win + ;) or drop a GIF file onto the board, add a caption if you like and press Send. GIFs can be up to 15 MB. Every PC keeps its own copy, so they work without internet |
| Attach files and images | Click the paperclip beside the message box, paste (Ctrl+V; screenshots and files copied in Explorer work), or drop files onto the board. Up to 5 files of up to 15 MB each per message. Images show in the chat and open larger when clicked; other files show with **Open** and **Save a copy**. Programs, scripts, web pages (.exe, .bat, .ps1, .lnk, .html …), SVGs and macro-enabled Office files can't be sent |
| Find a shared file again | The **Media** tab lists the images, files and GIFs shared in chat (filter by All / Images / Files, or search by name or sender). Click a picture to enlarge it; **Show in chat** jumps to the message. Files are kept for 7 days, then archived automatically |
| Share a file without sending a message | Click the **black hole** icon in the top bar to open the **Drop box**, then drag files or pictures onto the black hole (or click it to choose them). They are shared with every computer in the clinic but never go into the chat. Each shows who dropped it, with **Open**, **Save a copy** and **Remove** (which takes it out for everyone, with a few seconds to **Undo**). The icon shows how many new files others have dropped since you last looked. Up to 20 files at a time, each up to 15 MB, with the same restrictions as chat attachments (no programs, scripts, web pages or macro files). Files stay in the Drop box for 14 days (`DROP_RETENTION_DAYS` in `src/main/constants.js`), then are cleared automatically |
| Reply to a message | Point at it and click the reply arrow. A "Replying to…" strip appears above the message box, and the reply goes to the department that sent the original (its **To** button lights up; pick another if you want). The reply shows a quote of the original; click the quote to jump to it. **Esc** cancels the reply |
| Send a quick message | Click one of the buttons above the message box (such as "Client has arrived"). It sends straight away, with a few seconds to **Undo**. Change the buttons in **Settings → Quick messages** (wording, who it goes to, urgent or not) |
| Fix a typo | Point at your own message, click **⋯** then **Edit message**. You can edit for 15 minutes after sending, and it shows "edited". Only the department that sent a message can edit it |
| See who has read a message | Under messages your department sent: "✓ Seen by Clinical Team · 10:32". For a message to everyone it lists the departments that have seen it; hover it to see who is still to see it. A message counts as seen once it has been on screen for a second |
| Pin a notice for everyone | Click the pin in the toolbar and type the notice, or use **⋯ → Pin as a notice** on a message. It stays at the top of every board until someone clicks its ✕. A new notice replaces the old one |
| Quiet mode | Click the bell at the top of the board for 30 minutes or an hour of no sound. The badge still counts new messages, and **urgent** messages still make a sound |
| Send to one department | Click its button in the **To** row just above the message box (**Everyone**, then each department). The chosen one is filled in that department's colour, the message box takes its colour too and says "Message Nurses…", so it's hard to send to the wrong place. It stays chosen for the next message until you pick another. **←** / **→** move between the buttons |
| Flag something urgent | Click **Urgent** before sending; it plays a louder alert and shows in red |
| Filter | **All**, **For us** (sent directly to your department), **From us**, **Urgent** |
| React to a message | Point at it and click 👌 👍 😂 😅 or the custom “Dead inside” face. Reactions show under the message on every computer, e.g. "👍 You, Reception". Click your reaction again to take it back |
| Delete a message | Point at it and click the bin. **For me** hides it on this computer only. **For everyone** removes it from every computer, and is only offered for messages your department sent. **Undo** appears for a few seconds afterwards |
| Tidy up earlier days | Earlier days are folded into one banner each (showing how many messages, urgent and new ones it holds). Click a banner to open or fold that day. An open day's banner stays pinned at the top while you scroll through it. A clinic whose day starts later than midnight (`dayStartsAt`, see "Brands") groups by its own day, so a night shift isn't split at midnight |
| Delete a whole day | Point at a day's banner and click its bin. **For me** hides all of that day's messages on this computer; **Ours for everyone** removes the ones your department sent from every computer. It only deletes what's shown under the banner, so in the **Urgent** tab it only deletes that day's urgent messages. **Undo** appears afterwards |
| Search | Magnifying glass, or **Ctrl+F** |
| Set a reminder for someone | Switch to **Reminders**, pick their department, type their name (names used before are suggested), write the reminder and optionally tick **Due** to set a time. It stays until it’s dealt with |
| Deal with a reminder | Reminders for your department appear under **For us** (the tab shows how many are open, red if any are overdue). When one falls due, that department’s computers chime and the logo pulses. Click **✓ Done** when it’s handled; the department that sent it can **Cancel** it instead. Closed reminders move to **Done**, which you can clear on your own computer |
| Log a repeat script request | (Not in clinics whose brand turns Medications off.) A client phones in for chronic medication: switch to **Medications**, type the patient's name and surname, then the medication and the number of caps / tabs / mls / tubs. **Tab** moves along the boxes; press **+** (it's the next stop after the number) for a second medication, and **Enter** in the number box adds the request. The vets' computers chime, show it under **To dispense** (longest-waiting first), and the logo gets a **blue capsule badge** with the number of new requests (and a blue number on the Medications tab) until they open **Medications**. The badge is blue so it can't be mistaken for the red message count |
| Tick a request off | Click the circle beside it when the medication is ready. The request moves to **Done** (with **Undo** for a few seconds), and every computer in the department that logged it gets a **blue ✓ badge** on the logo (and a blue number on the Medications tab) plus a rising chime. Opening **Medications** clears it. The department that logged a request can **Cancel** it instead; **Reopen** puts a finished one back. Done requests stay listed for 14 days, and **Clear done** tidies the list on your own computer |
| Settings / Quit | Gear icon in the board, or right-click the OKV icon in the Windows system tray. Settings also shows which computers are on the network (with their versions, and when offline ones were last seen), and lets you save messages as a spreadsheet or back everything up |

The first time it runs, the app asks which department the computer belongs to. You can change this later in Settings.

## Installing on a clinic computer

1. Download `OKV-Messenger-Setup-x.y.z.exe` from the [Releases page](https://github.com/PatBad/OKV-Messenger-/releases/latest).
2. Run it. The installer isn't code-signed, so Windows may show "Windows protected your PC". Click **More info → Run anyway**.
3. Windows asks once for administrator permission. That adds the firewall rules the computers need to talk to each other. If you decline, the app still works, but messages can take a few seconds longer to arrive on that computer.
4. Pick the department. That's it: the app starts with Windows from now on.

The installer puts the app in the current Windows user's profile, so future updates install silently without any admin prompt.

### Installing from PowerShell

Instead of downloading by hand, open PowerShell on the computer and paste this, with the clinic's short name at the end (`okv`, `noordhoek`, `rosmead`, ...):

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/PatBad/OKV-Messenger-/main/install.ps1))) noordhoek
```

Run it with no name to list the clinics available. The script ([`install.ps1`](install.ps1)) finds the latest release, downloads that clinic's installer, checks it against the checksum in the release's `brands.json`, and runs it. It does nothing if that clinic's app is already installed and up to date, so it is safe to run twice. A file downloaded this way isn't marked as coming from the internet, so Windows normally doesn't show the "Windows protected your PC" warning. Windows still asks once for the firewall rules.

Options go after the name: `-Force` (reinstall anyway), `-Silent` (no installer window and no firewall prompt, like an auto-update), `-DryRun` (download and check, but don't install). If you can't pass options, set the name in an environment variable instead: `$env:MESSENGER_BRAND='noordhoek'; irm https://raw.githubusercontent.com/PatBad/OKV-Messenger-/main/install.ps1 | iex`

This only works once a release contains the clinic's installer and `brands.json`. Releases published before the brand system (up to 1.12.0) don't, so use the download link above for those. As with any command that runs a script from the internet, only run it from this repository's address.

## How messages get between computers

- Every running copy announces itself on the local network every few seconds (UDP port **41234**).
- When two computers notice their histories differ, they compare them and copy across whatever the other is missing (TCP ports **41235–41239**). New messages are also sent directly to every computer the moment you press Send.
- A computer that was switched off catches up automatically the next time it starts, as long as any other computer that has the messages is on.
- Messages are only accepted from private network addresses (192.168.x.x, 10.x.x.x, 172.16–31.x.x).

"Delete for everyone", reactions, reminders, medication requests, Drop box files, edits, "seen" receipts and pinned notices travel between computers the same way messages do, so a computer that was off catches up when it starts.

A GIF is stored once on each PC in `history\gifs\`, named by a fingerprint of its contents; the message only carries that fingerprint, and each PC fetches any GIF it is missing directly from another PC on the clinic network. (On PCs still on an older version, a GIF message shows as "[GIF]".)

### Automatic tidy-up and backups

Attached files and images are archived sooner: after **7 days** (`ATTACHMENT_RETENTION_DAYS` in `src/main/constants.js`) their files move to `history\archive\files\` and leave the Media tab, while the messages themselves stay on the board for the full 14 days (showing "archived" where the file was). Files on a message that was deleted for everyone are removed straight away. Each file is stored once per computer, named by a fingerprint of its contents, and computers fetch files they're missing directly from each other; `history\files` holds them.

Every computer keeps the last **14 days** of messages "live". Anything older is archived automatically when the app starts and every few hours afterwards: messages move to `history\archive\messages-YYYY-MM.jsonl` and their GIFs to `history\archive\gifs\`. Archived messages no longer show on the board, but they aren't lost: **Settings → History → Save as spreadsheet → Everything, including the archive** includes them. Messages that were deleted are not archived, and their GIFs are removed. The same rule runs on every computer, so they stay in step; the number of days is `RETENTION_DAYS` in `src/main/constants.js` (changing it needs a new release).

**Settings → History** can also save a day or week of messages as a CSV spreadsheet, and **Back up everything** copies the whole `history` folder and the settings into a dated folder you choose (a USB drive or a network folder, say). To restore a backup, close OKV Messenger, copy the backup's `history` folder over `%APPDATA%\OKV Messenger\history`, and start it again.

Each computer stores its history in `%APPDATA%\OKV Messenger\history\messages.jsonl`. Deleting never removes a message from that file: deletions are recorded separately (`deletions.jsonl` for everyone, `hidden.jsonl` for this computer only) and the message is just hidden from the board. Settings > "Open message history folder" opens it. Back up that file to keep a permanent copy.

**Computers on different network segments:** discovery only reaches computers on the same subnet. If some clinic computers are on another subnet, add their IP addresses to `staticPeers` in `%APPDATA%\OKV Messenger\config.json`, e.g. `"staticPeers": ["192.168.2.15"]`, then restart the app.

## Updates

Installed copies check this repository's GitHub Releases 30 seconds after starting and every 4 hours after that. A new version downloads in the background. It installs, and the app restarts itself a few seconds later, the next time the board is minimised, so it never interrupts someone typing. Staff can also click **Restart now** in the banner or in Settings.

> **The repository needs to be public** for the update check to work, because installed copies download releases without logging in to GitHub. The code contains no passwords or clinic data (messages never leave the clinic network), so making it public is safe. If it must stay private, updates have to be installed by hand from the Releases page.

### Releasing an update

1. Make and test your changes (`npm start`, `npm test`).
2. Bump the version. This commits and creates a tag such as `v1.0.1`:
   ```bash
   npm version patch
   ```
3. Push the commit and the tag:
   ```bash
   git push --follow-tags
   ```
4. GitHub Actions (`.github/workflows/release.yml`) runs the tests, builds an installer for every brand and publishes them together as one release. Every clinic computer picks up its own brand's update within 4 hours, or straight away on restart.

## Development

Requires Node.js 22 or newer.

```bash
npm install
```

```bash
npm start
```

| Command | What it does |
| --- | --- |
| `npm start` | Run the app from source as the OKV brand (`BRAND=name npm start` for another brand) |
| `npm test` | Run the tests (always with the OKV brand) |
| `npm run dist` | Build the installer for every brand into `dist/<brand>/` without publishing (`npm run dist -- okv` for just one) |
| `npm run brand -- name` | Make the working copy use another brand without starting it |
| `npm run icons -- name` | Regenerate a brand's icon files from its `logo.svg` |

### Changing the logo

Replace `brands/okv/logo.svg` with the clinic's logo (square artwork looks best, since it's shown in a circle), then run `npm run icons -- okv` to regenerate the `.ico`/`.png` files used by the installer, tray icon and window.

## Brands: a copy of the app for another clinic

One codebase makes any number of clinic copies, such as "OKV Messenger" and "Noordhoek Vet Messenger". Everything that differs between clinics lives in one folder per clinic, `brands/<id>/`:

| File | What it holds |
| --- | --- |
| `brand.json` | The product name, install identity, departments and their colours, theme colour, quick-message buttons, the network ID and ports, and where updates come from |
| `logo.svg` | The logo (square artwork) |
| `icon.ico`, `icon.png` | Made from the logo with `npm run icons -- <id>` |

Each clinic's copy is fully separate: its own installer, its own shortcut and data folder (so its own messages and settings), and its own network ID, so two clinics' apps never see each other even on the same network. They all share the same code, so a fix or feature you release reaches every clinic.

### Adding a clinic

1. Copy `brands/okv` to `brands/<newid>` (lower-case letters, digits and dashes).
2. Edit `brands/<newid>/brand.json` and replace the logo. The values that **must be different** from every other brand are `id`, `appId`, `packageName`, `productName`, `network.appId` and `update.channel`. Set `update.channel` to the new id (only one brand can use `null`, which is the original OKV update file `latest.yml`).
3. Run `npm run icons -- <newid>`, then `BRAND=<newid> npm start` (PowerShell: `$env:BRAND='<newid>'; npm start`) to look at it.
4. Run `npm test`. It refuses a brand file with mistakes or one that clashes with another brand.
5. Release as usual (below). The new clinic's installer appears on the same release as the others, named after its product name.

If the same clinic network runs two brands, give each a different `network.udpPort` and `network.tcpPorts` as well. Otherwise the defaults are fine, because the network ID already keeps them apart.

### How updates reach each clinic

Every release holds one installer and one update file per brand (for OKV `latest.yml`; for a brand with `"channel": "noordhoek"` it is `noordhoek.yml`). A clinic's app only looks at its own update file, so it only ever installs its own brand's installer.

### Optional brand settings

| Setting in `brand.json` | What it does |
| --- | --- |
| `"medications": false` | No **Medications** tab (repeat-script requests), and no blue medication badges or chimes. `medicationAlertDept` is then not needed. Leave it out (or `true`) to keep Medications |
| `"dayStartsAt": "08:00"` | When the board's "day" begins (a multiple of 5 minutes). Day banners, **Today** / **Yesterday**, deleting a day and deleting earlier days all use it, so an after-hours clinic's night shift stays under one banner instead of being split at midnight. Leave it out for midnight. Spreadsheet exports and the 14-day archive still use calendar days |
| `"appointments": { ... }` | The appointment schedule (below) |

Rosmead (TAH Rosmead, an after-hours clinic) uses `"medications": false` and `"dayStartsAt": "08:00"`, with Reception, Vets, Nurses and Admin.

### The appointment schedule (only for clinics that have it)

A brand with an `appointments` block in its `brand.json` gets an appointment whiteboard; a brand without one (OKV) has no trace of it: no button, no tray entry, no data file. At the moment only Noordhoek has it:

```json
"appointments": {
  "columns": [
    { "id": "consult1", "label": "Consult 1" },
    { "id": "consult2", "label": "Consult 2" },
    { "id": "procedures", "label": "Procedures" }
  ],
  "dayStart": "07:30",
  "dayEnd": "18:00"
}
```

`columns` are the parallel columns (1 to 6; the `id` is stored with each appointment, so don't rename or remove one that is in use, but its `label` can change freely) and `dayStart` / `dayEnd` are the opening hours drawn on the grid (times outside them can still be booked).

**Opening it:** the calendar button in the message board's top bar, or **Open appointments** in the tray icon's menu. It is its own window, so minimising the board leaves it open, and if it is closed it is reopened the same way. It remembers its size, position, row size and "keep on top".

**Using it:**
- **Book:** click an empty slot for a 15-minute appointment, or drag down an empty area for the length you want. A form asks for the patient (required), client, notes, colour (green, blue, pink, yellow or grey; it is only a label), column, date and times.
- **Move or change:** drag a block to another time or column, drag its top or bottom edge to change the length, or click it to edit or delete it (a delete can be undone straight away).
- **Zoom:** the **Minutes per row** buttons (5, 10, 15, 30) change the scale, and drags snap to that step.
- **Days:** Previous / Today / Next, or pick a date, to look ahead or back.

**How it is shared:** like messages, appointments are stored on every computer and copied between them over the clinic network (`history\appointments.jsonl`, included in **Back up everything**). Edits and deletes are recorded as new entries, so when two people change the same appointment the later change wins. A booking that overlaps another in the same column is refused; if two computers book the same slot at the same moment, both appear side by side with a red `!` so someone can sort it out. Unlike messages, appointments are never archived.

### Running two copies for testing

These environment variables let several copies run on one PC without clashing, and keep traffic on localhost so no firewall prompt appears:

```powershell
$env:OKV_DATA_DIR = "$PWD\.dev-data\a"; $env:OKV_BIND = "127.0.0.1"; $env:OKV_UDP_PORT = "42234"; $env:OKV_TCP_PORT = "42235"; $env:OKV_PEERS = "127.0.0.1:42334"; npm start
```

```powershell
$env:OKV_DATA_DIR = "$PWD\.dev-data\b"; $env:OKV_BIND = "127.0.0.1"; $env:OKV_UDP_PORT = "42334"; $env:OKV_TCP_PORT = "42335"; $env:OKV_PEERS = "127.0.0.1:42234"; npm start
```

The development-only variable `OKV_TEST_PICK` (a folder path) makes the export, backup and "Save a copy" buttons save into that folder instead of opening file dialogs, and stops "Open" launching programs, so they can be tested automatically.

### Project layout

```
src/main/main.js       Window (expand/collapse, drag, always on top), tray, IPC
src/main/store.js      History on disk (messages, deletions, reactions, reminders, medication requests) + validation + sync fingerprints
src/main/network.js    Peer discovery (UDP) and sync (HTTP) between computers
src/main/gifs.js      GIF files kept on this PC: checking, storing by fingerprint
src/main/geometry.js   Window-resizing maths
src/main/exporter.js   Saving messages as CSV, reading the archive, backups
src/main/files.js      Attached files: safety checks (blocked types, programs by content), storage by fingerprint
src/main/media.js      What the Media tab lists
src/main/updater.js    Auto-update from GitHub Releases
src/main/appointments.js  The appointment schedule's records and rules (only used by brands that have one)
src/renderer/schedule*.*  The appointment schedule window (page, styles, behaviour, and the unit-tested layout maths)
src/preload-schedule.js   The bridge for the schedule window
src/main/config.js     Per-computer settings (department, icon position, board size, …)
src/preload.js         The safe bridge between the window and the main process
src/renderer/          The interface (HTML/CSS/JS, no framework)
src/renderer/days.js   Which "day" a message belongs to (midnight, or the brand's dayStartsAt), shared with the main process
brands/<id>/          One clinic's identity: brand.json, logo.svg, icons (see "Brands")
scripts/lib/brand.js   Loads and checks a brand, applies it, and makes its installer settings
scripts/build.js       Builds the installer for each brand
build/installer.template.nsh  Adds the Windows Firewall rules during first install (filled in per brand)
assets/reactions/      Custom reaction pictures (e.g. "Dead inside")
test/                  node:test suites
```

## Troubleshooting

- **"No other computers found"**: check both computers are on the same network and running OKV Messenger. Check the firewall rules exist by running `netsh advfirewall firewall show rule name="OKV Messenger"`. To add them by hand, run the installer again as an administrator.
- **Logs**: `%APPDATA%\OKV Messenger\logs\okv.log`
- **Logo disappeared off-screen** (e.g. after unplugging a monitor): right-click the tray icon → **Move icon back to the corner**.
