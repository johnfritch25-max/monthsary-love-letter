# 💕 Customization Guide

## Quick Start Customization

### 1. Update Your Relationship Information

Open `src/data/constants.ts` and update these key fields:

```typescript
export const RELATIONSHIP_DATA = {
  // 🗓️ IMPORTANT: Set your relationship start date
  startDate: new Date('2024-01-01T00:00:00'), // Change this date!
  
  // 🔐 Secret message nickname (case-sensitive)
  favoriteNickname: 'baby', // Change to your nickname
  
  // 💌 Your personalized love letter
  loveLetterText: `Hi My Love ❤️

Happy Monthsary.

[Write your personalized message here...]

❤️`,

  // 🤫 Secret message content
  secretMessage: `I'll always choose you.

[Write your secret message here...]

❤️`,
}
```

### 2. Add Your Photos

1. **Add photos** to `public/images/` folder:
   ```
   public/images/
   ├── photo1.jpg
   ├── photo2.jpg
   ├── photo3.jpg
   └── ...
   ```

2. **Update memories array** in `constants.ts`:
   ```typescript
   memories: [
     {
       id: 1,
       image: '/images/photo1.jpg', // Your photo path
       date: 'January 15, 2024',    // Your actual date
       caption: 'Our first date ☕', // Your caption
     },
     // Add more memories...
   ],
   ```

### 3. Customize Timeline

Update your relationship milestones:

```typescript
timeline: [
  {
    id: 1,
    icon: '❤️',
    title: 'First Meeting',
    description: 'Tell your actual story of how you met...',
    date: 'Your actual date',
  },
  {
    id: 2,
    icon: '😊',
    title: 'First Date',
    description: 'Describe your first date...',
    date: 'Your first date',
  },
  // Add more milestones...
],
```

### 4. Add Background Music (Optional)

1. **Add audio file** to `public/audio/`:
   ```
   public/audio/
   └── our-song.mp3
   ```

2. **Update song info**:
   ```typescript
   song: {
     title: 'Perfect',
     artist: 'Ed Sheeran',
     audioUrl: '/audio/our-song.mp3',
   },
   ```

## Advanced Customization

### Colors and Theme

Edit `tailwind.config.ts`:

```typescript
colors: {
  pink: {
    50: '#your-color',
    100: '#your-color',
    // ... more shades
  },
  lavender: {
    100: '#your-color',
    // ... more shades  
  },
}
```

### Fonts

Current fonts (you can change in `globals.css`):
- **Headers**: Great Vibes (elegant script)
- **Body**: Dancing Script (handwritten)
- **UI**: Poppins (clean sans-serif)

### Animation Speed

Adjust animation speeds in component files:
- **Typewriter speed**: `speed={50}` (lower = faster)
- **Loading time**: Modify `LoadingScreen.tsx`
- **Transition delays**: Modify `delay` values in components

### Section Order

Modify section order in `src/app/page.tsx` by rearranging the JSX elements.

## Content Ideas

### Love Letter Ideas
- Specific memories you share
- Inside jokes between you two
- Things you love about them
- Future plans together
- How they make you feel

### Timeline Milestones
- First conversation/message
- First meeting
- First date
- First "I love you"
- Moving in together
- Meeting family/friends
- Special trips
- Anniversaries

### Photo Ideas
- First photo together
- Date photos
- Travel memories
- Everyday moments
- Special occasions
- Candid shots
- Screenshots of conversations

### Secret Message Ideas
- Future plans
- Deepest feelings
- Promises
- Inside memories
- Special meaning

## Technical Notes

### Image Optimization
- **Recommended size**: 800x600px or similar
- **Format**: JPG or PNG
- **File size**: Keep under 2MB each for better loading

### Audio Files
- **Format**: MP3 recommended
- **Quality**: 128kbps is sufficient
- **Length**: 3-5 minutes works best

### Mobile Optimization
The app is fully responsive, but test on actual devices for best results.

### Performance
- Large images may slow loading
- Too many animations may cause lag on older devices
- Test on various browsers

## Troubleshooting

### Common Issues

1. **Photos not showing**:
   - Check file paths are correct
   - Ensure files are in `public/images/`
   - Check spelling and case sensitivity

2. **Secret message not unlocking**:
   - Check `favoriteNickname` spelling
   - It's case-sensitive
   - No extra spaces

3. **Timer showing wrong time**:
   - Update `startDate` in constants.ts
   - Use correct date format

4. **Animations lagging**:
   - Close other browser tabs
   - Try a different browser
   - Reduce number of animated elements

### Getting Help

1. Check browser console for errors (F12)
2. Verify all file paths are correct
3. Make sure Next.js server is running
4. Test in incognito/private mode

## Final Tips

- **Test thoroughly** before sending
- **Preview on mobile** - many people view on phones
- **Add personal touches** - use your actual photos and memories
- **Timing matters** - surprise them at the right moment
- **Keep backups** - save your customized version

---

*Made with ❤️ for creating memorable digital love letters*