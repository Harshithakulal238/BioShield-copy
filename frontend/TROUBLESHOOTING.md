# Troubleshooting: Images Not Displaying

## Current Status
The app now uses **placeholder.co** which should display green placeholder images with plant names.

## If Images Still Don't Show:

### 1. Check Browser Console
- Press F12 to open Developer Tools
- Look for error messages in the Console tab
- Check Network tab to see if image requests are failing

### 2. Common Issues

#### CORS/Network Block
- External images may be blocked by firewall/corporate network
- Solution: Use local images (see IMAGE_SETUP.md)

#### Ad Blockers
- Some ad blockers block image placeholder services
- Solution: Whitelist the domain or use local images

#### Internet Connection
- If offline, external images won't load
- Solution: Use local images

### 3. Quick Fix: Use Local Images

1. **Download images** and save to `public/images/`:
   - `water-hyacinth.jpg`
   - `lantana-camara.jpg`
   - `parthenium.jpg`

2. **Update** `src/pages/Awareness.js`:
   ```javascript
   const waterHyacinthImg = '/images/water-hyacinth.jpg';
   const lantanaImg = '/images/lantana-camara.jpg';
   const partheniumImg = '/images/parthenium.jpg';
   ```

3. **Restart** the server: `npm start`

### 4. Alternative: Use Icon Fonts
If images won't work, you can use large emoji/icons instead:
```javascript
const waterHyacinthImg = '🌿'; // Display as large icon
```

## Test Images Work
To verify the current setup is working, check if you see:
- Green colored boxes with text "Water Hyacinth", "Lantana Camara", "Parthenium"

If you see these, the images ARE displaying correctly!

## Need Help?
Check the browser console (F12) for specific error messages and share them for further assistance.

