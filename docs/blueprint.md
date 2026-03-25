# **App Name**: NebulaLearn

## Core Features:

- User Authentication: Secure sign-in functionality supporting Google Auth and Email/Password, managing user profiles.
- Dynamic Study Content Display: Display study materials and structured content mirroring Firestore document structures, with real-time syncing indicators and skeleton loaders.
- Unified Navigation & Command Palette: A collapsible sidebar for site navigation and a global search (CMD+K) placeholder to quickly find subjects or initiate AI chats.
- AI Study Assistant Tool: An AI-powered chat interface providing streaming responses, markdown rendering, and 'Reference' chips for contextual actions, with a sidebar for 'Saved AI Insights'.
- Focused Study Mode (Zen Mode): A 'Zen Mode' toggle that hides navigational elements (sidebar, navbar) for a distraction-free study environment, featuring progressive disclosure for content.
- Performance Analytics & Tracking: Data visualizations like subject mastery progress rings and GitHub-style contribution heatmaps to track study consistency and progress.

## Style Guidelines:

- Dark color scheme to embody the 'Midnight Nebula' theme, using a deep slate background: #09090b.
- Primary accent color: A vibrant violet (#7C77F9) reflecting the indigo-to-violet gradient, designed to pop against the dark background.
- Accent color: A soft, desaturated sky blue (#A6CEE8) that provides a harmonious contrast to the primary and complements the overall dark scheme.
- Body and headline font: 'Inter' (sans-serif) for its modern, neutral, and highly readable qualities across various text scales.
- Utilize Lucide React icons with a consistent stroke width of either 1.5px or 2px for a refined and cohesive visual language.
- Glassmorphic elements for cards and sidebars, achieved with backdrop-blur-md and subtle border-white/10 for a sleek, contemporary feel.
- Responsive design with a fixed sidebar on desktop views for easy navigation, and a bottom navigation bar or hamburger menu for mobile devices.
- Incorporate Framer Motion for fluid layout transitions, specifically for slide-in sidebars, and engaging micro-interactions like scale-down effects on button clicks.