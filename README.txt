FUEL: calorie, activity and weight tracker (offline Android web app)
====================================================================

What's inside (4 tabs, each with sub-tabs)
- TODAY: Log food (barcode scan via Open Food Facts, offline label reading, quick re-add)
  and Week (7-day summary, calories per day, measured maintenance calories)
- ACTIVITY: Start live workouts (GPS routes for outdoor sports, rep counter,
  gym sets with weight/reps and a rest timer), History, Records (PBs, gym 1-rep max)
- BODY: Weight trend, Body fat with calipers, tape Measurements, Progress photos
- PLAN: Goals and profile (incl. trans profiles and hormone start date),
  Training plans, Meds (schedule, dose log, calendar reminders), Settings (themes, backup)
- All data is saved on the phone only (IndexedDB). Use Plan > Settings > Backup.

WHY IT NEEDS HOSTING
Android only lets a web app use GPS and work offline when it's opened from an
https:// address. Opening index.html straight from your phone's files won't work.
Free hosting takes about 5 minutes. After the first load, the app works offline.

OPTION A: GitHub Pages (free, permanent)
1. On a computer, make a free account at github.com.
2. Click "+" > "New repository", name it e.g. fuel, set Public, Create.
3. Click "uploading an existing file". Unzip fuel-app.zip and drag EVERYTHING
   inside the fuel-app folder (index.html, sw.js, lib, fonts, icons, ...) into the page.
   Click "Commit changes".
4. Go to Settings > Pages. Under "Branch" pick "main" and "/ (root)", Save.
5. After 1-2 minutes your app is at https://YOUR-NAME.github.io/fuel/

OPTION B: Netlify Drop (free account)
1. On a computer, go to app.netlify.com/drop and sign up for free.
2. Drag the unzipped fuel-app folder onto the page. You get an https:// link.

INSTALL ON THE PHONE
1. Open the link in Chrome on your Android phone.
2. Chrome menu (three dots) > "Add to Home screen" > "Install".
   Allow the camera when you first scan a barcode.
3. Open Fuel from the home screen. It runs full screen like a normal app.
4. The first time you track, allow location ("While using the app").
5. Scan a label once while online. After that it works offline too.

WANT A REAL .APK FILE?
Once it's hosted (step above), go to pwabuilder.com, paste your link,
then "Package for stores" > Android > "Download". You get an APK you can
install (allow "Install unknown apps" for your browser/files app). Free.

TIPS
- GPS: keep the screen on and the app open while tracking (it keeps the screen
  awake automatically). If the app is reloaded mid-workout, it restores the workout.
- Maps need internet. Areas you've already viewed are cached for offline use.
  Your route always records, even without a map.
- Calorie burn is an estimate. Log your weight first, since it's used in the formula.
- Label scanning: photograph only the nutrition table, close up, flat, good light.
  Always check the numbers before tapping Add.

Map data © OpenStreetMap contributors. Uses Leaflet (BSD-2) and Tesseract.js (Apache-2.0).
