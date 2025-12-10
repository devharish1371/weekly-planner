# 📋 Weekly Planner

A modern, visually stunning weekly planner built with React for desktop. Set daily and weekly goals, track your progress, and get comprehensive weekly summaries of your accomplishments.

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🌐 Live Demo

**[https://devharish1371.github.io/weekly-planner/](https://devharish1371.github.io/weekly-planner/)**

## ✨ Features

### 📅 Weekly Calendar View
- 7-day grid layout with intuitive week navigation
- Visual highlight for the current day
- Navigate between past and future weeks

### 🎯 Goal Management
- **Daily Goals** - Add specific goals for each day of the week
- **Weekly Goals** - Set overarching objectives in the sidebar
- **Priority Levels** - High (red), Medium (yellow), Low (green)
- **Quick Actions** - Edit, delete, and mark goals complete

### 📊 Weekly Summary
- Completion statistics with visual progress ring
- Lists of completed and pending goals
- **Carry Forward** - Move unfinished goals to the next week

### 💾 Data Persistence
- Automatic saving to browser localStorage
- Data persists across sessions
- No account or login required

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/devharish1371/weekly-planner.git

# Navigate to directory
cd weekly-planner

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with CSS variables
- **LocalStorage** - Client-side data persistence
- **GitHub Pages** - Hosting

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx        # Navigation and week controls
│   ├── WeekView.jsx      # 7-day calendar grid
│   ├── DayColumn.jsx     # Individual day with goals
│   ├── GoalItem.jsx      # Single goal component
│   ├── GoalForm.jsx      # Add/edit goal modal
│   ├── WeeklyGoals.jsx   # Sidebar for weekly goals
│   └── WeeklySummary.jsx # Weekly stats modal
├── hooks/
│   └── useLocalStorage.js # Persistence hook
├── utils/
│   └── dateUtils.js      # Date helper functions
├── App.jsx               # Main application
├── index.css             # Global styles
└── main.jsx              # Entry point
```

## 🎨 Design Features

- **Dark Theme** - Easy on the eyes with vibrant accent colors
- **Glassmorphism** - Modern frosted glass effects
- **Smooth Animations** - Polished micro-interactions
- **Responsive Grid** - Adapts to different screen sizes

## 📝 Usage

1. **Add a Daily Goal** - Click "+ Add Goal" on any day column
2. **Add a Weekly Goal** - Click "+" next to the Weekly Goals header
3. **Complete a Goal** - Click the checkbox to mark as done
4. **Edit/Delete** - Hover over a goal to see action buttons
5. **View Summary** - Click "📊 Weekly Summary" in the header
6. **Navigate Weeks** - Use arrow buttons to go to previous/next week

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ using React and Vite
