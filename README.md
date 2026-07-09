# 💕 Monthsary Letter - Premium Interactive Love Letter

A beautiful, romantic, and interactive digital love letter web application built with Next.js, React, Tailwind CSS, and Framer Motion. Perfect for celebrating monthsaries, anniversaries, or any special romantic occasion.

## ✨ Features

- **Beautiful Loading Screen** with animated hearts and progress bar
- **Interactive Intro** with envelope opening animation
- **Typewriter Love Letter** with realistic paper texture
- **Photo Gallery** with Polaroid-style memories
- **Interactive Timeline** of your relationship milestones
- **Live Relationship Timer** counting months, days, hours, minutes, seconds
- **100 Reasons Why I Love You** with card flipping animations
- **Music Player** with floating musical notes
- **Love Meter** with animated heart gauge
- **Secret Message** with lock/unlock functionality
- **Final Surprise** with confetti explosion
- **Night Sky Ending** with twinkling stars and shooting stars

## 🎨 Design Features

- **Glassmorphism** effects throughout
- **Floating hearts, petals, and sparkles** animations
- **Smooth transitions** and micro-interactions
- **Responsive design** for desktop, tablet, and mobile
- **Premium typography** with Google Fonts
- **Soft pink, lavender, and rose gold** color scheme
- **Paper textures** and realistic elements

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd monthsary-letter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Customize your content** (see Customization section below)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Customization

### 1. Personal Information

Edit `src/data/constants.ts` to customize:

```typescript
export const RELATIONSHIP_DATA = {
  // When your relationship started (for the timer)
  startDate: new Date('2024-01-01T00:00:00'),
  
  // Partner's favorite nickname (for secret message)
  favoriteNickname: 'baby',
  
  // Your love letter content
  loveLetterText: `Your personalized message here...`,
  
  // Secret message content
  secretMessage: `Your secret message here...`,
  
  // Timeline milestones
  timeline: [
    {
      id: 1,
      icon: '❤️',
      title: 'First Meeting',
      description: 'Your story here...',
      date: 'Your date here',
    },
    // Add more milestones...
  ],
  
  // Photo memories
  memories: [
    {
      id: 1,
      image: '/path/to/your/image.jpg',
      date: 'January 15, 2024',
      caption: 'Our first photo together',
    },
    // Add more memories...
  ],
};
```

### 2. Adding Real Photos

1. **Add your photos** to the `public/images/` folder
2. **Update the memories array** in `constants.ts`:
   ```typescript
   memories: [
     {
       id: 1,
       image: '/images/your-photo-1.jpg',
       date: 'Your date',
       caption: 'Your caption',
     },
   ]
   ```

### 3. Adding Background Music

1. **Add audio file** to `public/audio/`
2. **Update the song data** in `constants.ts`:
   ```typescript
   song: {
     title: 'Your Song Title',
     artist: 'Artist Name',
     audioUrl: '/audio/your-song.mp3',
   }
   ```
3. **Implement audio controls** in `MusicSection.tsx` (basic structure provided)

### 4. Colors and Styling

Customize colors in `tailwind.config.ts`:

```typescript
colors: {
  pink: {
    // Your pink shades
  },
  lavender: {
    // Your lavender shades  
  },
  'rose-gold': '#your-color',
}
```

### 5. Text Content

All text content can be customized in the `constants.ts` file, including:
- Love letter message
- Secret message content  
- Timeline milestones
- Memory captions
- Reasons why you love them (auto-generated but customizable)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)  
- **Mobile** (320px - 767px)

## 🎭 Animations

### Built-in Animations
- Floating hearts
- Falling flower petals
- Sparkles and stars
- Typewriter text effect
- Confetti explosions
- Smooth page transitions
- Hover and click effects

### Performance
- Optimized animations with Framer Motion
- Lazy loading for smooth performance
- Efficient re-renders

## 🔧 Technical Stack

- **Framework**: Next.js 15
- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Effects**: Canvas Confetti
- **Icons**: React Icons (optional)
- **Fonts**: Google Fonts (Dancing Script, Great Vibes, Poppins)

## 📦 Project Structure

```
monthsary-letter/
├── src/
│   ├── components/
│   │   ├── animations/     # Reusable animations
│   │   ├── sections/       # Main page sections
│   │   └── ui/            # UI components
│   ├── data/
│   │   └── constants.ts    # Customizable data
│   ├── hooks/             # Custom React hooks
│   └── utils/             # Utility functions
├── public/
│   ├── images/            # Your photos go here
│   └── audio/             # Background music files
└── README.md
```

## 🎁 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out/` folder

### Other Platforms
The app can be deployed to any static hosting service that supports Next.js.

## 💝 Tips for the Perfect Letter

1. **Personal Touch**: Use specific memories and inside jokes
2. **Photos**: Add real photos for emotional impact
3. **Music**: Include a song that's meaningful to your relationship
4. **Timeline**: Chronicle your actual relationship milestones
5. **Secret Message**: Use a nickname only you two know
6. **Timing**: Send it on a special date or surprise them

## 🐛 Troubleshooting

### Common Issues

1. **Images not showing**: Make sure images are in `public/images/` and paths are correct
2. **Animations lagging**: Check if device/browser supports hardware acceleration
3. **Audio not playing**: Ensure audio file format is supported (MP3 recommended)
4. **Mobile responsiveness**: Test on actual devices, not just browser dev tools

## 📄 License

This project is open source and available under the MIT License.

## 💌 Credits

Created with ❤️ for celebrating love and relationships. Feel free to customize and share the love!

---

**Made with love for love** 💕

*Perfect for monthsaries, anniversaries, Valentine's Day, or just because you love someone special.*