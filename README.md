# Live Reaction Coding Challenge
A simulated live reaction experience built with TypeScript, React, and Tailwind CSS.

## Features
- Simulated stream
- Clickable emoji reactions
- Floating emoji animation on reaction
- Simulated viewer count that changes randomly
- Background reactions from simulated viewers

## Tech Stack
- React with TypeScript
- Tailwind CSS
- Framer Motion for animations
- Vite for development tooling

## Prerequisites
- Install Node.js & npm: https://nodejs.org/

## Installation & Execution
```bash
# Install dependencies including vite, react, typescript, tailwindcss and framer-motion
npm install
# Run the local dev server
npm run dev
```
## Techstack Notes
- React is a modern, component-based library that makes it easy to build interactive UIs with dynamic state. The task required real-time user interaction, and React’s declarative approach is ideal for keeping the UI in sync with state changes.
- Tailwind CSS is used to design and style the UI quickly without writing custom CSS. It helps keep the design consistent, responsive, and clean by using ready-made classes. Since visual details like floating emojis and the viewer counter were important, Tailwind was used to work faster while keeping the code simple.
- Framer Motion is used to animate the floating emoji reactions and transitions. It's an animation library that works well with React, making it easy to trigger animations based on component states (e.g., when a new emoji appears). Compared to writing custom CSS, Framer Motion made the code cleaner and easier to work with.
- Vite is a the build tool and dev server known for its quick startup times and built-in support for TypeScript and React. As the project has to be quickly runnable and easily testable, Vite made it easier to set up and begin coding with no configuration.

## Design Notes
- The animated floating emojis were implemented to add visual polish to user reactions. 
- Due to the requirement that the program be run completely locally, emojis periodically animating without user input was implemented to simulate active user engagement.
- The viewer count that can fluctuate was implemented to simulate a livestream with an active engagement from a larger audience.