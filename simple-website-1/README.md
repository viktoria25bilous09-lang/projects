# Scenic Town — Tiny Tourist Site

This is a small static tourist page demonstrating:

- A short intro and welcome button
- A list of interesting places with photos and descriptions
- A photo gallery with a simple lightbox
- An embedded interactive map (click "Show on map" to jump to a location)

Files to look at:

```
simple-website-1/
├── index.html       # Tourist homepage
├── css/
│   └── styles.css   # Styling for layout, gallery, modal, map
├── js/
│   └── main.js      # Welcome button, modal and map logic
└── README.md        # This file
```

How to open:

1. From the project root, serve the folder and open in your browser. Python simple server works well:

```bash
cd simple-website-1
python3 -m http.server 8000
# then open http://127.0.0.1:8000 in your browser
```

Notes:

- Images use Unsplash public images via direct links for demo purposes.
- The map uses a simple Google Maps embed URL (no API key required for basic viewing).

Feel free to change coordinates or swap in your own photos.