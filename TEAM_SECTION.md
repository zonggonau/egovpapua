# Team Section Documentation

## Overview
The "Our Team" section has been added to the homepage to showcase team members by fetching their data from GitHub API.

## How It Works
- The component fetches user data from GitHub's public API
- Displays team member profiles with their avatar, bio, stats, and links
- Responsive design that matches the existing site theme
- Includes loading states and error handling

## Customization

### Adding/Removing Team Members
Edit the `githubUsernames` array in `components/Team.tsx`:

```typescript
const githubUsernames = [
  "zonggonau", // Main developer
  "octocat", // GitHub mascot (example)
  "torvalds", // Linux creator (example)
  // Add more team member GitHub usernames here
];
```

### What Information is Displayed
- Avatar image
- Name (or GitHub username if name is not set)
- GitHub username (@handle)
- Bio (if available)
- Repository count
- Followers count
- Following count
- Location (if available)
- Company (if available)
- Link to GitHub profile

### Styling
The component uses the existing design system:
- Glass morphism effects
- Gradient text colors
- Hover animations
- Responsive grid layout
- Dark mode support

### Features
- **Loading State**: Shows a spinner while fetching data
- **Error Handling**: Displays error message if GitHub API fails
- **Responsive**: Works on mobile, tablet, and desktop
- **Interactive**: Hover effects and animations
- **Accessibility**: Proper alt texts and semantic HTML

## API Rate Limits
GitHub API has rate limits:
- Unauthenticated requests: 60 requests per hour
- If you need more requests, consider adding API keys

## Future Enhancements
- Add filtering by team role
- Include social media links
- Add custom team member descriptions
- Implement caching for better performance
- Add team member search functionality
