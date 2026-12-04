# StarSign Keyboard - Project Steering Rules

**Project:** StarSign Keyboard (Kiroween Costume Contest Entry)
**Type:** Offline-ready Progressive Web App (PWA)
**Target:** Web Browser (Desktop & Mobile)

## Technology Stack Rules

1. **HTML5**: Use semantic HTML5 elements, WAI-ARIA attributes for accessibility, and proper PWA manifest structure.
2. **CSS3**: Modern CSS features only (Flexbox, Grid, CSS Variables, Transitions, Animations). No CSS frameworks.
3. **Vanilla JavaScript**: ES6+ features only. No external libraries or frameworks.
4. **PWA Standards**: Include manifest.json, service worker for offline functionality, and proper app icon sizes.

## Design & Theme Rules

### Color Palette
- **Background**: Deep space blue/navy (`#0a0e1a` or similar)
- **Primary**: Glowing gold (`#ffd700`, `#ffed4e`, `#ffaa00` gradients)
- **Secondary**: Cosmic purple (`#8a2be2`, `#9370db`)
- **Accent**: Star white (`#ffffff`, `#f0f8ff`)
- **Text**: Light gray/white (`#f5f5f5`, `#e0e0e0`)

### UI Requirements
- Dark starry-night theme with subtle space/stars background
- Keyboard keys should have glowing gold borders/animations
- Smooth transitions and hover effects
- Responsive design for all screen sizes
- Accessible color contrast ratios

### Animations
- Subtle star twinkling animations in background
- Glowing pulse effects on interactive elements
- Smooth key press animations
- Constellation-like connection animations between keys

## Assets Usage Rules

### Sign Language Images
- Use the existing `assets/Asl_alphabet_gallaudet.svg` file for sign language letters
- Extract individual sign images from the SVG for keyboard keys
- Ensure proper sizing and clarity on all display sizes
- Maintain accessibility with proper alt text for signs

### Keyboard Layout
- Create a virtual keyboard with sign language images on keys
- Include standard QWERTY layout plus special function keys
- Space bar should show the "space" sign or appropriate indicator
- Enter/Shift keys clearly labeled

## Development Rules

### File Structure
```
sign-star-keyboard/
├── index.html
├── manifest.json
├── service-worker.js
├── assets/
│   ├── Asl_alphabet_gallaudet.svg
│   ├── icons/ (PWA icons)
│   └── images/ (extracted sign images)
├── css/
│   ├── main.css
│   ├── theme.css
│   └── animations.css
└── js/
    ├── app.js
    ├── keyboard.js
    ├── pwa.js
    └── utils.js
```

### Code Standards
- Use descriptive variable/function names
- Comment complex logic
- Follow WCAG 2.1 AA accessibility guidelines
- Optimize for performance (minimal DOM manipulation, efficient animations)
- Progressive enhancement approach

### PWA Requirements
- Service worker for offline caching
- Web app manifest with proper metadata
- Install prompt support
- Offline fallback page
- App icon in multiple sizes

## Browser Compatibility
- Target modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Mobile-first responsive design

## Testing Requirements
- Test keyboard functionality
- Test PWA installation
- Test offline mode
- Test accessibility with screen readers
- Test on multiple screen sizes

## Kiroween Contest Considerations
- Creative use of theme (space/stars + sign language)
- Smooth user experience
- Visual appeal
- Technical implementation quality
- Originality and creativity

---
*This steering file influences all StarSign Keyboard development sessions. Follow these rules when generating HTML, CSS, or JavaScript files for this project.*