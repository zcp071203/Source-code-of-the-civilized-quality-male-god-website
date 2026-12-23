import React from 'react';
import {createRoot} from 'react-dom/client';
import SplitFlapText from './SplitFlapText';

const title = document.getElementById('socialTitle')!;
const words = [title.textContent!.trim(), title.dataset.english!];
const board = createRoot(title);
const watchTitle = new IntersectionObserver(([entry]) => {
  board.render(entry.isIntersecting ?
    <SplitFlapText words={words} align="center" flipDuration={0.13}
      stagger={0.034} cycleDelay={3100} flipsPerChar={4} charset="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
      fontSize="5.25cqw" gap={0} tileRadius=".15em" glare={.14}
      tileColor="#183348" textColor="#8ff3dc" depth={.55} />
    : <span>{words[0]}</span>);
}, {rootMargin:'80px'});
watchTitle.observe(title);
