# DG Initial Response

An offline lookup app for dangerous goods initial emergency response, for Australian responders. It installs to a phone's home screen and works with no signal.

Search by UN number, substance name, placard, guide number or Hazchem code, or scan the UN number off an orange panel or Emergency Information Panel with the phone camera. Scanning runs on the phone (Tesseract OCR) and always asks you to confirm the number before showing the guide. Guide pages, Table 1 and Table 3 isolation distances are from the **Emergency Response Guidebook 2024** (ERG 2024: US DOT PHMSA, Transport Canada, SCT Mexico), with North American phone instructions replaced by Australian ones (000, Poisons Information Centre 13 11 26).

The **Incident** tab adds:

- **On arrival**: the SISIACMR steps, summarised in our own words from Fire and Rescue NSW SOG 10.1 (2011), with tap-to-log time stamps, GPS location and notes. Copy the log to paste into a report. Stored only on the phone.
- **Zones**: Hot Zone (30 m minimum start), ERG Table 1/3 or guide isolation distances and the downwind protective action zone drawn against the wind direction. Wind fills in automatically from open-meteo.com (forecast model) for the placed incident, or your GPS position if no incident is placed nearby, and refreshes every 10 minutes while the screen is open and there is signal. The source and time are shown; with no signal the last reading stays with its age. Tapping a compass direction sets the wind by hand and stops auto updates until **Use auto wind** is tapped. The satellite map shows a wind arrow. Zones are drawn on a **satellite map** (if the map library is not saved yet, a plain diagram is shown instead; with no signal the zones still draw to scale on a plain background). The map (Leaflet 1.9.4 in `lib/leaflet`, BSD-2; NSW Imagery from NSW Spatial Services) lays the Hot, Warm and Cold zones (FRNSW SOG 10.1), optional Exclusion Zone, ERG distances, and a suggested decon point and ICP upwind over the site; drag the pin to centre it on the spill. Imagery needs signal; viewed tiles are cached for offline use.
- **Local contacts**: finds the NSW council from GPS (offline, `local/nsw.json`) with after-hours numbers collected from council websites in December 2026, plus NSW statewide numbers and your own saved numbers. Boundaries: ABS LGA 2025 (CC BY 4.0), simplified.
- **Table 2** water-reactive materials (ERG 2024) and **lithium battery / EV** guide pointers.

**Not yet verified for operational use.** This is a personal project. It is not endorsed by Fire and Rescue NSW or any agency. Always follow transport documents, the Emergency Information Panel, the SDS and your agency's procedures.

No data leaves the device. Anything you add in the Data tab is stored only in your browser.

## Hosting
Static files only: `index.html`, `sw.js` (offline cache), `manifest.webmanifest`, `icons/`, `ocr/` (Tesseract.js 7 and English LSTM data, Apache 2.0, about 7 MB downloaded per device and cached for offline use). Serve over HTTPS (for example GitHub Pages from the main branch root).
