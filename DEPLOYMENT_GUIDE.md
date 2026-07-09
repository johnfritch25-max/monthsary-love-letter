# 🚀 Deployment Guide

## Quick Deployment Options

### Option 1: Vercel (Recommended - Free)

**Easiest and most reliable option**

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "My romantic letter"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   - Get your link: `https://your-project.vercel.app`

3. **Custom Domain (Optional)**:
   - Buy domain from any provider
   - Add in Vercel dashboard
   - Example: `ourlovelet.com`

**Pros**: Free, automatic updates, fast, reliable
**Cons**: None for personal use

---

### Option 2: Netlify (Free)

1. **Build the project**:
   ```bash
   npm run build
   npm run export  # If using static export
   ```

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Drag & drop the `out/` folder
   - Get your link

**Pros**: Free, easy drag & drop
**Cons**: Manual updates

---

### Option 3: GitHub Pages (Free)

1. **Add to package.json**:
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d out"
     }
   }
   ```

2. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Deploy**:
   ```bash
   npm run build
   npm run deploy
   ```

4. **Enable GitHub Pages**:
   - Go to repository settings
   - Enable Pages from `gh-pages` branch

**Pros**: Free, integrated with GitHub
**Cons**: Public repository required

---

## Advanced Deployment

### Option 4: Custom Server

For complete control:

```bash
# Build for production
npm run build

# Run on server
npm start

# Or use PM2 for process management
pm2 start npm --name "love-letter" -- start
```

### Option 5: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Before Deployment Checklist

### ✅ Content Check
- [ ] Updated relationship start date
- [ ] Added your photos to `/public/images/`
- [ ] Customized love letter text
- [ ] Set correct secret nickname
- [ ] Updated timeline milestones
- [ ] Added your memories with correct dates

### ✅ Technical Check
- [ ] All images load properly
- [ ] Secret message unlocks with correct answer
- [ ] Timer shows accurate time
- [ ] Mobile responsive (test on phone)
- [ ] All animations work smoothly

### ✅ Final Test
- [ ] Test entire flow from start to finish
- [ ] Check on different browsers
- [ ] Test on mobile device
- [ ] Verify all sections load
- [ ] Confirm confetti works in final surprise

---

## Sharing Your Letter

### 1. Direct Link
Share the deployment URL:
```
https://your-love-letter.vercel.app
```

### 2. QR Code
Create a QR code linking to your letter:
- Use [qr-code-generator.com](https://qr-code-generator.com)
- Print on card or send digitally

### 3. Social Media
- **Instagram**: Story with link in bio
- **WhatsApp**: Direct message with link
- **Email**: Romantic email with the link

### 4. Creative Ideas
- **Surprise**: Set as their browser homepage
- **Timing**: Send at midnight on your monthsary
- **Physical**: QR code in a physical gift box
- **Calendar**: Schedule email to send automatically

---

## Security & Privacy

### Public vs Private
- **Public**: Anyone with link can access
- **Private**: Requires authentication (advanced setup)

### Data Privacy
- No personal data is stored on servers
- Everything runs in the browser
- Photos are served as static files

### Protecting Your Content
- Use obscure deployment names
- Don't share link publicly
- Consider password protection for sensitive content

---

## Custom Domain Setup

### 1. Buy Domain
Popular registrars:
- Namecheap
- GoDaddy  
- Google Domains
- Cloudflare

### 2. Connect to Vercel
1. In Vercel dashboard, go to your project
2. Click "Domains"
3. Add your domain
4. Update nameservers at your registrar

### 3. SSL Certificate
- Automatically provided by Vercel
- Your site will be accessible via `https://`

---

## Troubleshooting Deployment

### Common Issues

1. **Build Failures**:
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **Images Not Loading**:
   - Check file paths start with `/`
   - Verify images are in `public/` folder
   - Check file extensions match

3. **Animations Not Working**:
   - Check browser compatibility
   - Verify Framer Motion is installed
   - Test in different browsers

4. **Mobile Issues**:
   - Test responsive design
   - Check touch interactions
   - Verify viewport meta tag

### Error Messages

**"Module not found"**:
- Check import paths
- Verify file exists
- Check spelling and case

**"Build failed"**:
- Check console errors
- Verify all dependencies installed
- Check TypeScript errors

---

## Performance Optimization

### Image Optimization
```bash
# Install optimization tools
npm install sharp

# Optimize images before deployment
```

### Bundle Size
- Check bundle analyzer
- Remove unused dependencies
- Lazy load heavy components

### Loading Speed
- Compress images
- Use WebP format when possible
- Minimize animations on mobile

---

## Backup & Updates

### Version Control
```bash
# Create release tags
git tag -a v1.0 -m "First deployment"
git push origin v1.0
```

### Content Updates
1. Edit `constants.ts`
2. Commit changes
3. Push to GitHub
4. Auto-deploy (Vercel) or redeploy manually

### Backup Strategy
- Keep original photos saved locally
- Export final customized code
- Save deployment URL and settings

---

## Cost Considerations

### Free Tiers
- **Vercel**: Free for personal projects
- **Netlify**: 100GB bandwidth/month free
- **GitHub Pages**: Free for public repos

### Paid Features
- Custom domains: ~$10-15/year
- Extra bandwidth: ~$20/month
- Private repositories: GitHub Pro

### Total Cost
**Free option**: $0 (using free deployment + GitHub)
**Premium option**: ~$15/year (custom domain only)

---

## Support & Maintenance

### Regular Updates
- Check for dependency updates
- Test functionality periodically
- Update content for new milestones

### Monitoring
- Set up uptime monitoring
- Check analytics (optional)
- Monitor performance

### Long-term Care
- Renew domain annually
- Keep deployment platform account active
- Backup content regularly

---

*Ready to share your love with the world! 💕*