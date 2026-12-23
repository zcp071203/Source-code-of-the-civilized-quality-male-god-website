import React from 'react';
import {createRoot} from 'react-dom/client';
import StarBorder from './StarBorder';
import { mountPhone } from './phone';
function toTop() {
  if (parent !== window) return parent.postMessage({type:'gh-home'}, '*');
  const goHome = () => location.assign('index.html?back=1');
  const turns = (window as Window & {pageTurns?: {browseHome(done:()=>void):void}}).pageTurns;
  if (turns) turns.browseHome(goHome);
  else goHome();
}

mountPhone(toTop);
import SteamDeck from './SteamDeck';
createRoot(document.getElementById('steamDeck')!).render(<SteamDeck/>);

const contact = document.getElementById('gameContact');
if (contact) {
  createRoot(contact).render(
    <StarBorder as="a" className="profile-card__contact" href="join.html" target="_top"
      radius={99} thickness={1.6} color="#83ffe6" trailColor="#43baff"
      backgroundColor="#0a222b" textColor="#90ffe5" borderColor="#368e89"
      sparkle hover="lap" clickPulse>
      <span aria-hidden="true" className="mail-icon" />联系我
    </StarBorder>
  );
}

import RotatingText from './RotatingText';
const welcome = document.getElementById('gameWelcome');
if (welcome) {
  createRoot(welcome).render(
    <>欢迎<RotatingText texts={['技术交流', '项目合作', '同好交友']}
      staggerDuration={0.035} rotationInterval={2000} /></>
  );
}