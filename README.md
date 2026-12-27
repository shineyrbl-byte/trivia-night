# Trivia Night

Ten questions, one clock, and a friend who types “obviously” after every answer.

**Play it: https://shineyrbl-byte.github.io/trivia-night/**

![Trivia Night](screenshot.png)

## How to play

Open a room and send the four letters to your friends. Everybody gets the same question at the same time. Be right and be quick, and several right answers in a row give extra points. Up to twelve people, or alone. The keys 1 to 4 work too.

## How it works

The server keeps the answers until everybody has chosen, so they are not in the messages that your browser gets. (The questions are open source, so a very determined cheat could still read them here.) A room and the names in it are deleted some time after the last move, when somebody opens a new room a day or more later.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `rules.js`, the rooms in `rooms.js` and the screen in `app.js`. `npm run dev` runs the whole game on your computer. The public page uses a small function on Vercel with a Turso database, in the [raja-mantri](https://github.com/shineyrbl-byte/raja-mantri) project.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
