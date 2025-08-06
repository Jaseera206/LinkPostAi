# **App Name**: LinkPostAI

## Core Features:

- Auth0 Authentication and LinkedIn Connection: Authenticate users via Auth0 with LinkedIn OAuth 2.0. Use LinkedIn's `/ugcPosts` or `/organizationPosts` API to publish content
- Credential Management: Credential Store that shows LinkedIn connection status, supporting reconnect functionality.
- AI-Powered Post Generation: Leverage Gemini AI to generate LinkedIn post content based on user-defined topics, including generating formal post text and LinkedIn-optimized hashtags; the Gemini AI is used as a tool to incorporate hashtags if applicable.
- Centralized Dashboard: Dashboard Interface for managing connections, generating posts, and viewing history.
- Post Preview: Preview posts generated using AI
- Post publishing and scheduling: Post to linkedIn personal page or company page
- Post log: Keep track of post statuses with key metadata; allow users to schedule posts to either personal accounts or business pages.

## Style Guidelines:

- Primary color: Saturated blue (#4285F4) evoking professionalism and connection, akin to the LinkedIn brand itself.
- Background color: Light gray (#F5F5F5), providing a clean and modern backdrop that is easy on the eyes.
- Accent color: Analogous cyan (#00BCD4), providing contrast to indicate interactive elements
- Body and headline font: 'PT Sans', a sans-serif font for clear, accessible information display.
- Use flat, line-based icons related to social media, content creation, and scheduling, providing a professional yet friendly feel.
- The dashboard should follow a card-based design for each section (Credential Store, AI Generator, History), and make the layout responsive.
- Employ subtle transitions and animations, such as loading spinners, to indicate processing and maintain a fluid user experience.