# Football Badge Quiz

A real-time multiplayer quiz game where players compete to identify football team badges from around the world.

## Overview

This application is a web-based multiplayer quiz game built with Node.js, Express, and Socket.io. Players connect to the game, guess the names of football teams based on their badges, and compete in real-time rankings.

## Features

- **Real-time multiplayer gameplay** with live synchronization across all connected players
- **Automatic badge rotation** every 10 seconds with random team selections
- **Smart answer validation** supporting team names and alternative spellings
- **Live ranking system** with instant score updates
- **Normalized string matching** handling accents, case sensitivity, and whitespace
- **Responsive web interface** for seamless gameplay experience

## Technology Stack

- **Backend**: Node.js with Express.js framework
- **Real-time communication**: Socket.io for WebSocket connections
- **Frontend**: Vanilla HTML, CSS, and JavaScript
- **Data storage**: JSON file containing team badge information

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Or use the production command:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
├── server.js           # Main server application
├── package.json        # Dependencies and scripts
├── data/
│   └── escudos.json   # Team badge data
└── public/
    ├── index.html     # Game interface
    ├── styles.css     # Application styling
    └── client.js      # Client-side logic
```

## How to Play

1. Enter your player name when prompted
2. Wait for a team badge to appear on screen
3. Type the correct team name in the input field
4. Submit your answer to earn points for correct guesses
5. Monitor the live ranking to see your position against other players
6. New badges appear automatically every 10 seconds

## Game Rules

- Players earn 1 point for each correct answer
- Answer validation accepts official team names and common alternatives
- Rankings update in real-time across all connected players
- Case sensitivity and accents are automatically handled