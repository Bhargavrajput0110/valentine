# Quick Start Guide 💕

## What You Have

A cute, simple, interactive Valentine's Day website with three scenes:

1. **Envelope** - Click to open
2. **Question** - Ask "Will you be my Valentine?" with a fleeing "No" button
3. **Celebration** - Confetti explosion when they say "Yes"

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Project Structure

```
e:\Valentine\
├── src/
│   ├── Scene.tsx                    # Main logic
│   ├── App.tsx                      # Entry point
│   ├── index.css                    # Global styles
│   ├── components/
│   │   ├── Envelope.tsx             # Opening animation
│   │   ├── QuestionScene.tsx        # Main interaction
│   │   └── CelebrationScene.tsx     # Confetti & celebration
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── README.md                         # Full documentation
├── IMPLEMENTATION.md                 # Technical details
└── QUICKSTART.md                     # This file
```

## Key Features

### 🎁 Opening Envelope
- Hover over the envelope (it's floating!)
- Click it to open
- Smooth animation plays
- Transitions to the question

### 💬 The Question
- Cute teddy bear emoji 🧸
- Ask "Will you be my Valentine?"
- Two buttons: **YES** and **No**
- The **No** button runs away when you try to click it! 😄

### 🎉 Celebration
- Character jumps with joy
- 50 heart particles explode in all directions
- Bouncing emojis
- Celebratory message

## Customization (Easy!)

### Change Colors
Edit Tailwind classes in components:
```tsx
// In QuestionScene.tsx
className="text-pink-600"  // Change to any color
```

Available color options:
- `pink-200, pink-300, pink-400, pink-500, pink-600`
- `blue-300, blue-400`
- `yellow-200, yellow-300`
- `red-*, green-*, purple-*, etc.`

### Change Text
```tsx
// In QuestionScene.tsx
<h1 className="text-4xl font-bold text-pink-600 text-center max-w-md">
  Your custom text here! 💕
</h1>
```

### Change Animations
```tsx
// In Envelope.tsx
gsap.to(envelopeRef.current, {
  y: -20,            // How far to float (increase for more)
  duration: 2,       // Animation speed (decrease = faster)
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});
```

### Adjust Confetti
```tsx
// In CelebrationScene.tsx
for (let i = 0; i < 50; i++) {  // Change 50 to more/fewer particles
```

## Build for Production

```bash
npm run build
```

This creates a `dist/` folder with your optimized website.

**File sizes:**
- JavaScript: ~88KB (gzipped)
- CSS: ~3.95KB (gzipped)
- Total: < 100KB

## Deploy (Choose One)

### Deploy to Vercel (Easiest)
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
1. Build: `npm run build`
2. Drag `dist/` folder to [netlify.com](https://netlify.com)
3. Done! Your site is live.

### Deploy to GitHub Pages
```bash
# Build the project
npm run build

# Deploy dist/ folder to gh-pages
```

## Troubleshooting

### "Command not found: npm"
- Install Node.js from [nodejs.org](https://nodejs.org)
- Restart your terminal

### Dev server won't start
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### Animations look choppy
- Close other browser tabs
- Disable browser extensions
- Try a different browser

### Confetti not showing
- Check browser console for errors (F12)
- Make sure JavaScript is enabled
- Try refreshing the page

## File Explanations

### Scene.tsx
- Main component managing all 3 scenes
- Handles button fleeing logic
- Orchestrates animations

### Envelope.tsx
- HTML envelope that opens when clicked
- Uses CSS `clipPath` for the flap shape
- GSAP animations for opening

### QuestionScene.tsx
- Displays the question and buttons
- No button flees on hover/click
- Character emoji floats up/down

### CelebrationScene.tsx
- Character jumps repeatedly
- Creates 50 confetti particles
- Each particle has random motion and rotation

## Performance

- **No bloat**: Removed 3D libraries (79% size reduction)
- **Fast**: Pure React with GSAP animations
- **Smooth**: 60 FPS animations
- **Mobile-friendly**: Works on all devices

## Browser Support

Works on all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Tips & Tricks

1. **Make the No button harder to catch:**
   ```tsx
   // In Scene.tsx handleNoHover()
   const randomX = (Math.random() - 0.5) * 500;  // Increased range
   ```

2. **Add more confetti:**
   ```tsx
   // In CelebrationScene.tsx
   for (let i = 0; i < 100; i++) {  // Changed from 50
   ```

3. **Slow down animations:**
   ```tsx
   duration: 1.0,  // Increase this value
   ```

4. **Add custom emoji:**
   ```tsx
   <div className="text-7xl">
     🎉  // Change to any emoji
   </div>
   ```

## Next Steps

1. ✅ Get it working locally
2. ✅ Try customizing colors
3. ✅ Try changing text
4. ✅ Deploy to Vercel/Netlify
5. ✅ Share with someone special! 💕

## Need Help?

- Check [IMPLEMENTATION.md](./IMPLEMENTATION.md) for technical details
- Check [README.md](./README.md) for feature documentation
- React docs: https://react.dev
- GSAP docs: https://gsap.com/docs
- TailwindCSS: https://tailwindcss.com

## Have Fun! 🎉

This is a simple but charming way to ask someone special to be your Valentine. 

**Good luck!** 💕

---

Made with ❤️ | February 3, 2026
