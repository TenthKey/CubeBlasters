import Phaser from 'phaser';
import { VectorFont } from '../utils/VectorFont';
import { CONFIG } from '../config';

export class TitleScene extends Phaser.Scene {
  private font: VectorFont | null = null;
  
  constructor() {
    super({ key: 'TitleScene' });
  }
  
  create(): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    
    this.font = new VectorFont(this);
    
    // Draw title "CUBE BLASTERS" in top half (centered)
    const titleText = 'CUBE BLASTERS';
    const titleSize = 48;
    const titleWidth = this.font.getTextWidth(titleText, titleSize);
    const titleY = height * 0.3;
    this.font.drawText(width / 2 - titleWidth / 2, titleY, titleText, titleSize);
    
    // Draw menu options in bottom half (centered)
    const menuStartY = height * 0.6;
    const menuSpacing = 40;
    const menuSize = 20;
    
    const menu1 = "PRESS 'H' FOR HIGH SCORES";
    const menu1Width = this.font.getTextWidth(menu1, menuSize);
    this.font.drawText(width / 2 - menu1Width / 2, menuStartY, menu1, menuSize);
    
    const menu2 = "PRESS 'I' FOR GAME INSTRUCTIONS";
    const menu2Width = this.font.getTextWidth(menu2, menuSize);
    this.font.drawText(width / 2 - menu2Width / 2, menuStartY + menuSpacing, menu2, menuSize);
    
    const menu3 = "PRESS SPACE BAR TO PLAY";
    const menu3Width = this.font.getTextWidth(menu3, menuSize);
    this.font.drawText(width / 2 - menu3Width / 2, menuStartY + menuSpacing * 2, menu3, menuSize);
    
    // Set up keyboard input
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
      if (event.code === 'Space' && !event.repeat) {
        this.scene.start('GameScene');
      } else if (event.key.toLowerCase() === 'h') {
        // TODO: Navigate to High Scores scene (Phase 5)
        console.log('High Scores - Coming in Phase 5');
      } else if (event.key.toLowerCase() === 'i') {
        this.scene.start('InstructionScene');
      }
    });
  }
}

