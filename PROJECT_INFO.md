# TechFrontier Problem Statements Viewer

A modern, responsive web application built with Next.js and shadcn/ui to display team registrations and their problem statements for the TechFrontier event.

## 🚀 Features

- **66 Registered Teams** - Complete list of all participating teams
- **Advanced Search** - Search by team name, leader, problem statement, or team number
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Dark Mode Support** - Automatic theme switching based on system preferences
- **Modern UI** - Built with shadcn/ui components for a clean, professional look
- **Real-time Statistics** - Shows total teams and unique problem statements

## 📋 Team Information Displayed

For each team, the application shows:
- Team Number (ID)
- Team Name
- Team Leader
- Problem Statement
- Registration Date & Time

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.4 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Runtime**: Node.js

## 🏃 Running the Application

1. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
techfrontier-ps/
├── app/
│   ├── page.tsx          # Main application page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   └── ui/               # shadcn/ui components
│       ├── card.tsx
│       ├── select.tsx
│       ├── button.tsx
│       └── tabs.tsx
├── data/
│   └── teams.ts          # Team data (66 teams)
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🎨 Features in Detail

### Search Functionality
- Real-time search across all team data
- Searches through team names, leaders, problem statements, and team numbers
- Shows filtered results count
- Instant feedback with no loading delays

### Team Display
- Clean card-based layout
- Color-coded team number badge
- Organized information sections:
  - Team Leader info box
  - Registration date info box
  - Problem statement highlight box

### Statistics Dashboard
- Total teams registered
- Count of unique problem statements
- Visual cards with gradient styling

## 🎯 Problem Statements Categories

The teams are working on various cybersecurity and software development challenges:
- AI/ML Security (Deepfake Detection, Fraud Detection, Anomaly Detection)
- Blockchain Applications (NFT Marketplace, Supply Chain, File Integrity)
- Cybersecurity Tools (Ransomware Detection, Phishing Detection, Vulnerability Testing)
- Business Modules (HR Management, Digital Marketing, E-commerce)
- IoT Applications (Child Safety, Navigation)
- And many more...

## 📝 Data Management

All team data is stored in `/data/teams.ts` as a TypeScript array. To update team information:
1. Open `data/teams.ts`
2. Modify the team objects in the array
3. Save the file - changes will reflect immediately in development mode

## 🌐 Deployment

The application can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any platform supporting Next.js

To build for production:
```bash
npm run build
npm start
```

## 📄 License

This project is created for the TechFrontier event.

## 🤝 Support

For any issues or questions, please contact the development team.

---

Built with ❤️ for TechFrontier 2025
