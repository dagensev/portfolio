# Link-in-Bio Static Website

A beautiful, modern link-in-bio static website that presents all your social media accounts in an aesthetic, easy-to-navigate interface.

## Overview

This is a static single-page website where visitors can view your profile and access all your social media links in one place. It features smooth animations, responsive design, dark/light mode support, and client-side click tracking.

## Features

- **Profile Section**: Displays avatar, name, and bio description with elegant typography
- **Social Media Links**: Grid of clickable cards for Instagram, Twitter, LinkedIn, GitHub, YouTube, TikTok, Twitch, and Discord
- **Click Tracking**: Tracks clicks in browser memory (resets on page reload)
- **Theme Toggle**: Switch between light and dark modes with persistent preference in localStorage
- **Responsive Design**: Optimized for mobile and desktop viewing
- **Gradient Background**: Animated gradient with blur effects for visual appeal
- **100% Static**: No backend required - just HTML, CSS, and JavaScript

## Technical Stack

- **Frontend**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with Shadcn UI components
- **Icons**: Font Awesome for social media icons
- **Deployment**: Can be hosted on any static hosting service (Netlify, Vercel, GitHub Pages, etc.)

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── ProfileSection.tsx       # Profile display with avatar, name, bio
│   │   ├── SocialLinkCard.tsx       # Individual social link card
│   │   ├── SocialLinksGrid.tsx      # Grid container for social links
│   │   ├── ThemeToggle.tsx          # Dark/light mode toggle
│   │   └── GradientBackground.tsx   # Animated gradient background
│   ├── pages/
│   │   └── Home.tsx                 # Main landing page with static data
│   └── App.tsx                      # App router and providers

shared/
└── schema.ts                        # TypeScript types for type safety
```

## Customizing Your Content

All content is defined in `client/src/pages/Home.tsx`. To customize:

### Update Your Profile

Edit the `staticProfile` object:

```typescript
const staticProfile: Profile = {
  id: '1',
  name: 'Your Name',                          // Change this
  bio: 'Your bio description goes here',      // Change this
  avatarUrl: profileImage,                    // Replace with your image
};
```

### Update Your Social Links

Edit the `staticSocialLinks` array:

```typescript
const staticSocialLinks: SocialLink[] = [
  {
    id: '1',
    platform: 'Instagram',
    url: 'https://instagram.com/yourusername',  // Change URL
    icon: 'fa-brands fa-instagram',             // Font Awesome icon class
    order: 0,                                   // Display order
    clicks: 0,
  },
  // Add, remove, or modify links as needed
];
```

### Replace Profile Picture

Replace the generated profile image at:
`attached_assets/generated_images/Professional_profile_picture_placeholder_933c456d.png`

Or update the import in `Home.tsx` to point to your own image.

## Available Font Awesome Icons

Common social media icons you can use:
- Instagram: `fa-brands fa-instagram`
- Twitter/X: `fa-brands fa-twitter` or `fa-brands fa-x-twitter`
- LinkedIn: `fa-brands fa-linkedin`
- GitHub: `fa-brands fa-github`
- YouTube: `fa-brands fa-youtube`
- TikTok: `fa-brands fa-tiktok`
- Twitch: `fa-brands fa-twitch`
- Discord: `fa-brands fa-discord`
- Facebook: `fa-brands fa-facebook`
- Snapchat: `fa-brands fa-snapchat`
- Pinterest: `fa-brands fa-pinterest`
- Reddit: `fa-brands fa-reddit`
- Spotify: `fa-brands fa-spotify`

Find more icons at: [Font Awesome Brands](https://fontawesome.com/search?o=r&m=free&f=brands)

## Design Features

The website follows modern design principles:
- **Mobile-first**: Optimized for mobile viewing (primary use case)
- **Centered layout**: Single-column design with max-width constraint
- **Card-based**: Each link is a polished card with hover animations
- **Minimal animations**: Subtle transitions for professional feel
- **Typography scale**: Clear hierarchy from profile name to link text
- **Spacing system**: Consistent padding and gaps throughout

## Dark Mode

The theme toggle in the top-right corner allows visitors to switch between light and dark modes. The preference is saved to localStorage and persists across visits.

## Development

### Running Locally
```bash
npm run dev
```

The development server will start on port 5173 (Vite default) or as configured in your environment.

### Building for Production
```bash
npm run build
```

This generates static files in the `dist/public` directory ready for deployment.

### Preview Production Build
```bash
npm run preview
```

## Deployment

This is a static website and can be deployed to any static hosting service:

### Netlify
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist/public`

### Vercel
1. Import your repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist/public`

### GitHub Pages
1. Build locally: `npm run build`
2. Push `dist/public` contents to `gh-pages` branch

### Any Static Host
Simply upload the contents of `dist/public` after running `npm run build`.

## Click Tracking

Click tracking works entirely in the browser using React state. Clicks are counted during the current session but reset when the page is refreshed. This is perfect for a static site as it requires no backend.

If you need persistent analytics:
- Add Google Analytics
- Use a service like Plausible or Fathom
- Integrate with a third-party analytics API

## Browser Support

The website works on all modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- CSS Custom Properties (CSS Variables)
- localStorage API

## Performance

- Minimal dependencies
- Optimized images
- Code splitting via Vite
- Fast loading times
- No external API calls

Enjoy your beautiful link-in-bio website!
