import Phaser from 'phaser';
import { VectorFont } from '../utils/VectorFont';

export class InstructionScene extends Phaser.Scene {
  private font: VectorFont | null = null;
  
  constructor() {
    super({ key: 'InstructionScene' });
  }
  
  create(): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    
    this.font = new VectorFont(this);
    
    // Instructions title (centered)
    const titleText = 'GAME INSTRUCTIONS';
    const titleSize = 32;
    const titleWidth = this.font.getTextWidth(titleText, titleSize);
    this.font.drawText(width / 2 - titleWidth / 2, 50, titleText, titleSize);
    
    // Control instructions (centered)
    const startY = 150;
    const spacing = 30;
    const controlSize = 18;
    
    const controlsLabel = 'CONTROLS:';
    const controlsLabelWidth = this.font.getTextWidth(controlsLabel, 24);
    this.font.drawText(width / 2 - controlsLabelWidth / 2, startY, controlsLabel, 24);
    
    const control1 = 'LEFT ARROW - ROTATE COUNTERCLOCKWISE';
    const control1Width = this.font.getTextWidth(control1, controlSize);
    this.font.drawText(width / 2 - control1Width / 2, startY + spacing * 2, control1, controlSize);
    
    const control2 = 'RIGHT ARROW - ROTATE CLOCKWISE';
    const control2Width = this.font.getTextWidth(control2, controlSize);
    this.font.drawText(width / 2 - control2Width / 2, startY + spacing * 3, control2, controlSize);
    
    const control3 = 'DOWN ARROW - FORWARD THRUST';
    const control3Width = this.font.getTextWidth(control3, controlSize);
    this.font.drawText(width / 2 - control3Width / 2, startY + spacing * 4, control3, controlSize);
    
    const control4 = 'UP ARROW - REVERSE THRUST';
    const control4Width = this.font.getTextWidth(control4, controlSize);
    this.font.drawText(width / 2 - control4Width / 2, startY + spacing * 5, control4, controlSize);
    
    const control5 = 'SHIFT - FIRE';
    const control5Width = this.font.getTextWidth(control5, controlSize);
    this.font.drawText(width / 2 - control5Width / 2, startY + spacing * 6, control5, controlSize);
    
    const control6 = 'P - PAUSE / RESUME';
    const control6Width = this.font.getTextWidth(control6, controlSize);
    this.font.drawText(width / 2 - control6Width / 2, startY + spacing * 7, control6, controlSize);
    
    const control7 = 'Q - QUIT (WITH CONFIRMATION)';
    const control7Width = this.font.getTextWidth(control7, controlSize);
    this.font.drawText(width / 2 - control7Width / 2, startY + spacing * 8, control7, controlSize);
    
    // Gameplay instructions (centered)
    const gameplayY = startY + spacing * 10;
    const gameplayLabel = 'GAMEPLAY:';
    const gameplayLabelWidth = this.font.getTextWidth(gameplayLabel, 24);
    this.font.drawText(width / 2 - gameplayLabelWidth / 2, gameplayY, gameplayLabel, 24);
    
    const gameplay1 = 'SHOOT CUBES TO SPLIT THEM INTO SMALLER ONES';
    const gameplay1Width = this.font.getTextWidth(gameplay1, controlSize);
    this.font.drawText(width / 2 - gameplay1Width / 2, gameplayY + spacing * 2, gameplay1, controlSize);
    
    const gameplay2 = 'AVOID COLLISIONS TO KEEP YOUR SHIELD UP';
    const gameplay2Width = this.font.getTextWidth(gameplay2, controlSize);
    this.font.drawText(width / 2 - gameplay2Width / 2, gameplayY + spacing * 3, gameplay2, controlSize);
    
    const gameplay3 = 'CLEAR ALL CUBES TO COMPLETE THE LEVEL';
    const gameplay3Width = this.font.getTextWidth(gameplay3, controlSize);
    this.font.drawText(width / 2 - gameplay3Width / 2, gameplayY + spacing * 4, gameplay3, controlSize);
    
    // Return instruction (centered)
    const returnText = 'PRESS SPACE TO RETURN';
    const returnSize = 20;
    const returnWidth = this.font.getTextWidth(returnText, returnSize);
    this.font.drawText(width / 2 - returnWidth / 2, height - 60, returnText, returnSize);
    
    // Set up keyboard input
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
      if (event.code === 'Space' && !event.repeat) {
        this.scene.start('TitleScene');
      }
    });
  }
}

