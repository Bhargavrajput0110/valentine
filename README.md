# ❤️ Will You Be My Valentine? - Simple & Cute React Version

A cute, simple, and interactive Valentine's Day web experience built with React, GSAP animations, and TailwindCSS.

## 🎨 Features

### Scene 1: The Envelope (Intro)
- Beautiful animated envelope with floating motion
- Click to open and reveal the question
- Smooth opening animation with the flap rotating

### Scene 2: The Question (Interactive)
- Cute emoji character (teddy bear 🧸)
- "Will you be my Valentine?" question
- **Yes Button**: Click to celebrate!
- **No Button**: Flees away when you hover over it (can't escape! 😄)

### Scene 3: Celebration (Happy Ending)
- Character jumps up and down with joy
- 50+ heart particle confetti explosion
- Celebratory message with bouncing emojis
- Joyful animations

## 🛠️ Tech Stack

- **React 19** - UI framework
- **GSAP** - Smooth animations
- **TailwindCSS** - Utility-first CSS styling
- **Vite** - Lightning-fast build tool
- **TypeScript** - Type safety

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to see the experience in action.

### Production Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── Scene.tsx                 # Main orchestrator component
├── App.tsx                   # App wrapper
├── index.css                 # Global styles
├── components/
│   ├── Envelope.tsx          # Opening envelope animation
│   ├── QuestionScene.tsx     # Question with buttons
│   └── CelebrationScene.tsx  # Celebration with confetti
```

## 🎮 Interactive Features

### Fleeing No Button
The "No" button implements a fun physics-based escape system:
- Detects when cursor gets close
- Smoothly moves away from the cursor
- Can't be clicked (you'll always need to say "Yes"! 💕)
- Fun text hint: "The 'No' button is camera shy!"

### Particle Confetti
- 50+ heart particles spawn on celebration
- Random direction and velocity spread
- Gravity-like falling effect with GSAP
- Fade out animation

## 🎨 Color Palette

- **Pink**: #FFB3BA, #FF69B4, #FF1493 (primary colors)
- **Yellow**: #FFD700 (accents)
- **Blue**: #B3E5FC (secondary)
- **Gradient**: Blush to Baby Blue background

## 🔧 Customization

### Change Colors
Edit Tailwind classes in the component files:
```tsx
className="bg-pink-400"  // Change to any Tailwind color
```

### Adjust Animations
Modify GSAP parameters in each component:
```tsx
gsap.to(element, {
  duration: 0.6,      // Change animation speed
  ease: 'back.out',   // Change easing function
})
```

### Modify Confetti
Customize particle count and spread in `CelebrationScene.tsx`:
```tsx
for (let i = 0; i < 50; i++) {  // Change particle count
  // ... particle creation
}
```

## 📱 Mobile Friendly

- Fully responsive design with TailwindCSS
- Touch-friendly button sizes
- Works on all modern browsers

## 🎬 Animation Details

### Envelope Opening
- Flap rotates 180 degrees
- Letter fades out upward
- Smooth transition to question scene

### No Button Escape
- Uses relative positioning with transforms
- GSAP smoothly animates position
- Random direction calculation

### Celebration Confetti
- Timeline-based particle spawning
- Burst effect with random angles
- Gravity simulation with GSAP

## 📚 Resources

- [React Docs](https://react.dev/)
- [GSAP Docs](https://gsap.com/docs/)
- [TailwindCSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vite.dev/)

## 💝 Made with love for Valentine's Day

Simple, cute, and fun! Perfect for sending to someone special. 💕

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
