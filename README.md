# Public API Hub

A curated directory of free public APIs for developers and creators.  
Built with Next.js 14, Tailwind CSS, and TypeScript.

## Live Demo
**[Public-api-hub](https://public-api-web.vercel.app)** 


## Project Overview
This project is a modern, responsive directory of public APIs where developers can discover, search, and explore free APIs across various categories. Built as part of the RaftLabs internship assessment, it demonstrates proficiency with Next.js 14, TypeScript, Tailwind CSS, and modern web development practices.

## Features

### Core Features
- **Browse APIs** - View a curated collection of public APIs across multiple categories
- **Advanced Search & Filtering** - Search by API name, filter by category or authentication type
- **Sorting** - Sort APIs alphabetically (A–Z or Z–A)
- **API Detail Pages** - Each API has a dedicated page showing comprehensive information
- **Dark/Light Mode** - Full theme switching with persistent preference
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **SEO Ready** - Proper metadata, sitemap, and structured data

### Extended Features
- **Explore More APIs** - Additional page demonstrating scalability
- **Performance Optimized** - Static generation with fast page loads
- **Clean Navigation** - Intuitive user experience with clear hierarchy
- **Polish & Interactions** - Smooth transitions and hover effects

##  Tech Stack

### Frontend
- **Next.js 14** - App Router for routing and rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - useState, useEffect, useMemo for state management

### Development Tools
- **ESLint & Prettier** - Code quality and formatting
- **Git & GitHub** - Version control
- **Vercel** - Deployment platform

### Data Management
- **Static JSON Files** - No database required
- **Programmatic Pages** - Dynamic routes for API details
- **ISR Ready** - Infrastructure for incremental static regeneration

## Dataset

### Source
The API data is sourced from the **[public-apis GitHub repository](https://github.com/public-apis/public-apis)**, a community-maintained collection of free APIs.

### Data Structure
Each API entry includes:
- `slug` - Unique identifier for routing
- `api_name` - Name of the API
- `description` - Brief description of functionality
- `category` - Classification (Animals, Weather, Finance, etc.)
- `authentication_type` - Auth method (None, apiKey, OAuth)
- `base_url` - API endpoint

### Data Processing
1. **Data Extraction** - Selected relevant APIs from the public-apis repository
2. **Cleaning & Formatting** - Standardized categories and descriptions
3. **Enhancement** - Added unique slugs and improved metadata
4. **Organization** - Split into main and extended datasets for scalability

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/PriyadharshiniRVP/public-api-web.git

# Navigate to project directory
cd public-api-web

# Install dependencies
npm install

```
### Available Scripts
``bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
``
### Design Inspiration
1.Reference Sites: public-apis pages

2.Design Principles: Clean, minimal, developer-focused

3.Color Palette:

  -Light: White background with zinc/gray accents

  -Dark: Dark gray background with light text

Typography: System fonts for readability

### Key Design Decisions
1.Card-based Layout - Easy scanning of API information

2.Consistent Spacing - 4px baseline grid for visual harmony

3.Accessible Colors - WCAG compliant contrast ratios

4.Interactive Elements - Clear hover and focus states
### AI Tools used

1.Deepseek - Data Cleaning and formatting

2.Chatgpt - Code templates and Comparison.

### Example AI prompts:
1."Create a responsive API browser component in Next.js with TypeScript that includes search, filter by category, filter by authentication type, and sort functionality. Use Tailwind CSS for styling with dark mode support."

2."Implement a dark/light theme toggle in Next.js that persists user preference across sessions. Include smooth transitions and ensure all components adapt properly.
"
3.Data formatting - "I have API data that needs to be formatted into JSON. Here's what I have: [pasted raw API data].
I need each API to have: slug, api_name, description, category, authentication_type, base_url.
Create a clean JSON structure with proper formatting. Also generate TypeScript interfaces for this data."


### Deployment
Deployed on Vercel

-The project is deployed on Vercel with:

-Automatic Deployments - On every push to main branch

-Edge Network - Global CDN for fast loading

-SSL Certificate - Secure HTTPS connections

-Custom Domain - Configured through Vercel dashboard

### Learning Outcomes

### Technical Skills Developed

- **Next.js App Router Mastery** - Learned extensive knowledge of Next.js 14 App Router, dynamic routing, and server/client component patterns
- **Tailwind CSS Expertise** - Gained deep understanding of utility-first CSS, responsive design techniques, and dark mode implementation
- **TypeScript Proficiency** - Improved type safety and interface design for better code quality
- **Performance Optimization** - Learned Lighthouse optimization and best practices for fast web applications
### What I Learned
Through this project, I gained extensive practical experience with:
1. **Next.js 14** - App Router, dynamic routes, static generation
2. **Tailwind CSS** - Advanced responsive techniques, custom configurations
3. **React Patterns** - Custom hooks, state management, performance optimization
4. **TypeScript** - Interfaces, type safety, generics
5. **Modern Web Development** - SEO optimization, accessibility, performance metrics
### Given more time, I would focus on:

## UI/UX Polish (2-3 days)
1. **Enhanced Animations** - Add micro-interactions and smooth transitions
2. **Better Loading States** - Skeleton loaders and progressive enhancement
3. **Advanced Filtering** - Multi-select filters and saved preferences
4. **Improved Visual Hierarchy** - Better typography and spacing system

This project was a comprehensive learning experience that significantly advanced my skills in modern web development, particularly in Next.js and Tailwind CSS.


### Contributing
Contributions are welcome! Please follow these steps:

-Fork the repository

-Create a feature branch (git checkout -b feature/AmazingFeature)

-Commit changes (git commit -m 'Add AmazingFeature')

-Push to branch (git push origin feature/AmazingFeature)

-Open a Pull Request


### Acknowledgments
-public-apis community for the dataset

-Next.js Team for the amazing framework

-Vercel for deployment platform

-RaftLabs for the internship opportunity and assessment

### Contact
**[Priyadharshini ](mailto:priyarama2209@gmail.com)**


