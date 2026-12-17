# Habesha Calendar

A standalone, offline-first Ethiopian calendar PWA built with HTML, CSS and vanilla JavaScript.

**Developer:** Kalkidan Aemro  
**University:** University of Gondar  
**Student ID:** 00558

## No backend / no external database

This project does not use PostgreSQL, MySQL, MongoDB, Firebase, Supabase, Node.js backend or Express. Events are stored in the browser using IndexedDB. Preferences use LocalStorage.

## Run in VS Code

1. Extract `habesha-calendar.zip`.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Choose the extracted `habesha-calendar` folder.
5. Install the VS Code extension **Live Server** (by Ritwick Dey), if it is not installed.
6. Right-click `index.html` and select **Open with Live Server**.
7. Your browser opens the app, usually at `http://127.0.0.1:5500`.

You can also use the VS Code terminal:
```bash
npx serve .
```
Then open the local address shown in the terminal.

> Important: Do not double-click `index.html` if you want the PWA offline service worker. Use Live Server or another local HTTP server. Core pages may open as a file, but PWA installation and service worker caching require localhost or HTTPS.

## Features

- Ethiopian 13-month calendar
- Ethiopian ↔ Gregorian date converter
- Fixed Ethiopian holidays and an Orthodox Easter estimate
- Personal events saved in IndexedDB
- Event search, edit and delete
- JSON backup and restore
- English / Amharic interface
- Light / dark theme
- PWA manifest and service worker
- Offline caching after first successful load

## Data and privacy

Events and preferences stay in the current browser profile on the current device. Clearing browser site data can delete them. Use **My Events → Export backup** regularly. Importing a backup replaces the existing event list.

There is no account synchronization or cloud backup.

## Testing

- Convert Ethiopian 2017-01-01 and check it against September 2024 calendar.
- Try Pagume day 6 in a leap year and day 6 in a non-leap year (the latter must be rejected).
- Add, edit, search and delete a personal event.
- Refresh the page and verify the event remains.
- Export a JSON backup, clear events, then restore the backup.
- Switch English/Amharic and light/dark modes.
- Open browser DevTools → Application → Service Workers to check PWA registration when using localhost.

## Calendar calculation note

The converter uses the Ethiopian calendar epoch and four-year leap cycle. Holiday dates are provided as a practical starter set. Orthodox Easter is calculated using a Julian Easter computus and a modern Gregorian offset; verify religious observance dates with an authoritative Ethiopian church calendar before relying on them for official scheduling.

## Android

This is an installable PWA. On Android Chrome, open the app over localhost/HTTPS hosting and use the browser menu → **Install app** or **Add to Home screen**. For a native APK, a separate Capacitor packaging step is needed.
