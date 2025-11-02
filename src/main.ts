import Phaser from 'phaser';
import { TitleScene } from './scenes/TitleScene';
import { InstructionScene } from './scenes/InstructionScene';
import { GameScene } from './scenes/GameScene';
import { CONFIG } from './config';

// Calculate canvas size maintaining 1.33:1 aspect ratio
function getCanvasSize(): { width: number; height: number } {
  const maxWidth = window.innerWidth * 0.95;
  const maxHeight = window.innerHeight * 0.95;
  
  // Try to fit width
  let width = maxWidth;
  let height = width / CONFIG.ASPECT_RATIO;
  
  // If too tall, fit height instead
  if (height > maxHeight) {
    height = maxHeight;
    width = height * CONFIG.ASPECT_RATIO;
  }
  
  return { width, height };
}

const { width, height } = getCanvasSize();

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: CONFIG.PLAYFIELD_WIDTH,
  height: CONFIG.PLAYFIELD_HEIGHT,
  parent: 'game-container',
  backgroundColor: CONFIG.BACKGROUND_COLOR,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0, x: 0 }, // Zero gravity
      debug: false
    }
  },
  scene: [TitleScene, InstructionScene, GameScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: CONFIG.PLAYFIELD_WIDTH,
    height: CONFIG.PLAYFIELD_HEIGHT
  }
};

// Handle window resize
window.addEventListener('resize', () => {
  // Game will handle resize via Phaser's scale manager
});

const game = new Phaser.Game(config);

export default game;

