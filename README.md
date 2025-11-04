# MiniGame Collection

A collection of three classic games built with Next.js 16, featuring a clean black-and-white design, full mobile support, and PWA capabilities.

## 🎮 Games

### 1. Tic Tac Toe
- **3 Board Sizes**: 3×3, 4×4, and 5×5
- **Smart AI**: Play against an intelligent computer opponent
- **Win Conditions**: Customizable winning streak (3, 4, or 5 in a row)
- **Statistics**: Track your wins, losses, and win streaks

### 2. Minesweeper
- **3 Difficulty Levels**:
  - Easy: 9×9 grid with 10 mines
  - Medium: 16×16 grid with 40 mines
  - Hard: 16×30 grid with 99 mines
- **Chord Click**: Click revealed numbers to auto-reveal adjacent cells
- **Flag System**: Right-click to mark potential mines
- **Timer**: Track your solving speed
- **Statistics**: Win rate, best times, and achievement tracking

### 3. Sudoku
- **3 Difficulty Levels**: Easy, Medium, and Hard
- **Note-Taking**: Add small notes to cells to track possibilities
- **Color Marking**: Mark cells with 6 different colors to organize your strategy
- **Hint System**: Get help on selected cells when stuck
- **Validation**: Real-time checking for invalid moves
- **Statistics**: Track completion times and win rates

## ✨ Features

- **🎨 Clean Design**: Minimalist black-and-white theme with dark/light mode support
- **📱 Mobile-First**: Fully responsive design optimized for all screen sizes
- **💾 PWA Support**: Install on your phone for offline play
- **📊 Statistics Dashboard**: Comprehensive stats and achievements for each game
- **🏆 Achievement System**: Unlock achievements as you play
- **📜 Game History**: Review your past games and performance
- **⚡ Fast Performance**: Built with Next.js 16 and Turbopack

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/minigame.git

# Navigate to the project directory
cd minigame

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start playing!

### Build for Production

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16.0.1](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)

## 📁 Project Structure

```
minigame/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Main game selection page
│   ├── layout.tsx           # Root layout with theme provider
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── game/                # Tic Tac Toe components
│   ├── minesweeper/         # Minesweeper components
│   ├── sudoku/              # Sudoku components
│   ├── ui/                  # Reusable UI components (shadcn)
│   ├── achievement-toast.tsx
│   ├── game-selection.tsx
│   ├── pwa-installer.tsx
│   └── theme-provider.tsx
├── hooks/                   # Custom React hooks
│   ├── use-game-state.tsx   # Tic Tac Toe game logic
│   ├── use-minesweeper-state.tsx
│   └── use-sudoku-state.tsx
├── lib/                     # Utility functions and logic
│   ├── game-logic.ts        # Tic Tac Toe AI and logic
│   ├── game-data.ts         # Stats and achievements
│   ├── minesweeper-logic.ts
│   ├── minesweeper-data.ts
│   ├── sudoku-logic.ts
│   ├── sudoku-data.ts
│   └── utils.ts
└── public/                  # Static assets
    ├── manifest.json        # PWA manifest
    ├── sw.js               # Service worker
    └── icons/              # App icons
```

## 🎯 Game Controls

### Tic Tac Toe
- **Click**: Place your mark (X or O)
- **New Game**: Start a fresh game
- **Change Size**: Switch between 3×3, 4×4, and 5×5 boards

### Minesweeper
- **Left Click**: Reveal a cell
- **Right Click**: Flag/unflag a cell
- **Click Number**: Chord click to reveal adjacent cells (if flags match)
- **Restart**: Start a new game with the same difficulty

### Sudoku
- **Select Cell**: Click on any cell
- **Enter Number**: Click number buttons (1-9) to fill the cell
- **Notes Mode**: Toggle to add small notes to cells
- **Color Mode**: Select a color, then click cells to mark them
- **Hint**: Get the correct number for the selected cell
- **Erase**: Clear the selected cell

## 🏆 Achievements

Each game features unique achievements to unlock:

- **Tic Tac Toe**: First win, win streaks, perfect games
- **Minesweeper**: Speed runs, perfect clears, difficulty milestones
- **Sudoku**: Completion times, no-hint victories, difficulty challenges

## 📱 PWA Installation

### On Mobile (iOS/Android)
1. Open the app in your browser
2. Look for the "Install App" prompt
3. Tap "Install" to add to your home screen
4. Launch from your home screen like a native app

### On Desktop
1. Look for the install icon in your browser's address bar
2. Click to install
3. Access from your applications menu

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Inspired by classic puzzle games

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Enjoy playing! 🎮**
