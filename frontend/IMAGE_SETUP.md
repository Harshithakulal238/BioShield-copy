# Image Setup Instructions

## Problem
Images may not display due to:
- CORS (Cross-Origin Resource Sharing) restrictions
- Network/firewall blocking external URLs
- Unsplash hotlinking policies

## Solution: Use Local Images

### Step 1: Download Images
Download these images and save them in `public/images/` folder:

1. **Water Hyacinth** - Save as `water-hyacinth.jpg`
   - URL: https://cdn.mos.cms.futurecdn.net/amP5Y28YZC2pPUdgvhDe38.jpg

2. **Lantana Camara** - Save as `lantana-camara.jpg`
   - URL:https://www.housedigest.com/img/gallery/how-to-successfully-grow-and-take-care-of-lantana-plants/intro-1651584009.jpg

3. **Parthenium** - Save as `parthenium.jpg`
   - URL: https://bs.plantnet.org/image/o/f5f5b5277f13324455804aa2cfc3c3a0ba10d4a8

### Step 2: Update Awareness.js

Replace the image URLs in `src/pages/Awareness.js`:

**Change from:**
```javascript
const waterHyacinthImg = 'https://images.unsplash.com/...';
```

**Change to:**
```javascript
const waterHyacinthImg = '/images/water-hyacinth.jpg';
const lantanaImg = '/images/lantana-camara.jpg';
const partheniumImg = '/images/parthenium.jpg';
```

### Step 3: Restart Server
```bash
npm start
```

## Alternative: Use Placeholder Images

If you want to use placeholder images instead:

```javascript
const waterHyacinthImg = 'https://via.placeholder.com/400x400/4CAF50/FFFFFF?text=Water+Hyacinth';
const lantanaImg = 'https://via.placeholder.com/400x400/66BB6A/FFFFFF?text=Lantana';
const partheniumImg = 'https://via.placeholder.com/400x400/81C784/FFFFFF?text=Parthenium';
```

## Verify
Check that images display correctly in your browser when you navigate to the Awareness page.

