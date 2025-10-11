# TechFrontier Problem Statements Viewer

A modern web application built with Next.js 15, TypeScript, and shadcn/ui to display team registrations and their problem statements for the TechFrontier hackathon.

## 🚀 Features

- **66 Teams Display**: View all registered teams with their problem statements
- **Search Functionality**: Real-time search across team names, leaders, and problem statements
- **Detailed Problem Descriptions**: Complete problem statement details from OWASP and other tracks
- **Dark Mode Support**: Automatic dark mode with system preferences
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## 📋 Tech Stack

- **Framework**: Next.js 15.5.4 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Runtime**: Node.js 24.9.0

## 🛠️ Getting Started

### Prerequisites

- Node.js 20+ or Node.js 24.9.0
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd techfrontier-ps
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deploy on Vercel

This project is optimized for Vercel deployment with the following configurations:

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment.

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Vercel Dashboard](https://vercel.com/new)
3. Import your repository
4. Vercel will automatically detect Next.js and configure settings
5. Click "Deploy"

### Environment Variables (if needed)

No environment variables are required for this project as it uses static data.

## 📁 Project Structure

```
techfrontier-ps/
├── app/
│   ├── page.tsx          # Main application page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   └── ui/               # shadcn/ui components
├── data/
│   ├── teams.ts          # Team registration data
│   ├── problemDescriptions.ts  # Problem statement descriptions
│   └── data.json         # Complete problem statements data
├── lib/
│   └── utils.ts          # Utility functions
├── next.config.ts        # Next.js configuration (Vercel optimized)
├── vercel.json           # Vercel deployment configuration
└── package.json          # Project dependencies

```

## 🎨 Features Breakdown

### Search & Filter
- Real-time search across all team data
- Filters by team name, leader name, problem statement, and team number
- Shows count of filtered results

### Statistics Dashboard
- Total teams registered (66)
- Unique problem statements (34)

### Team Cards
- Team number badge
- Team name and leader information
- Complete problem statement with full description
- Expandable details with requirements and bonus challenges

## 🔧 Configuration Files

### next.config.ts
- Configured with `output: 'standalone'` for Vercel optimization
- React Strict Mode enabled
- Image optimization enabled
- Compression enabled

### vercel.json
- Build command: `npm run build`
- Framework: Next.js
- Production environment variables

## 📝 License

This project is created for the TechFrontier hackathon event.

## 👥 Contributors

- Developed for TechFrontier hackathon participants
- Problem statements from OWASP and various tech tracks

## 🐛 Issues & Support

For issues or questions, please contact the hackathon organizers.

---

**Built with ❤️ using Next.js and shadcn/ui**
# techfrontier-ps
