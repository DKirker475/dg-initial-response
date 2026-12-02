# DG Initial Response

An offline lookup app for dangerous goods initial emergency response, for Australian responders. It installs to a phone's home screen and works with no signal.

Search by UN number, substance name, placard or guide number. Guide pages, Table 1 and Table 3 isolation distances are from the **Emergency Response Guidebook 2024** (ERG 2024: US DOT PHMSA, Transport Canada, SCT Mexico), with North American phone instructions replaced by Australian ones (000, Poisons Information Centre 13 11 26).

**Not yet verified for operational use.** This is a personal project. It is not endorsed by Fire and Rescue NSW or any agency. Always follow transport documents, the Emergency Information Panel, the SDS and your agency's procedures.

No data leaves the device. Anything you add in the Data tab is stored only in your browser.

## Hosting
Static files only: `index.html`, `sw.js` (offline cache), `manifest.webmanifest`, `icons/`. Serve over HTTPS (for example GitHub Pages from the main branch root).
