import { VectorFont } from '../utils/VectorFont';

export class HUD {
  private scene: Phaser.Scene;
  private font: VectorFont;
  private scoreText: Phaser.GameObjects.Graphics | null = null;
  private levelText: Phaser.GameObjects.Graphics | null = null;
  private shieldText: Phaser.GameObjects.Graphics | null = null;
  
  private score: number = 0;
  private level: number = 1;
  private shield: number = 100;
  
  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.font = new VectorFont(scene);
  }
  
  update(score: number, level: number, shield: number): void {
    this.score = score;
    this.level = level;
    this.shield = shield;
    this.render();
  }
  
  private render(): void {
    // Clear previous text
    if (this.scoreText) this.scoreText.destroy();
    if (this.levelText) this.levelText.destroy();
    if (this.shieldText) this.shieldText.destroy();
    
    const playfieldWidth = 1000;
    const playfieldHeight = 750;
    const fontSize = 20;
    const padding = 20;
    const hudY = 25; // Position HUD above the top border line (visible above border at y=50)
    
    // Score (top-left)
    const scoreText = `SCORE: ${this.score}`;
    this.scoreText = this.font.drawText(
      padding,
      hudY,
      scoreText,
      fontSize
    );
    
    // Level (top-center)
    const levelText = `LEVEL: ${this.level}`;
    const levelTextWidth = this.font.getTextWidth(levelText, fontSize);
    this.levelText = this.font.drawText(
      playfieldWidth / 2 - levelTextWidth / 2,
      hudY,
      levelText,
      fontSize
    );
    
    // Shield (top-right) - properly positioned to be visible
    const shieldText = `SHIELD: ${Math.round(this.shield)}%`;
    const shieldTextWidth = this.font.getTextWidth(shieldText, fontSize);
    this.shieldText = this.font.drawText(
      playfieldWidth - shieldTextWidth - padding,
      hudY,
      shieldText,
      fontSize
    );
  }
  
  destroy(): void {
    if (this.scoreText) this.scoreText.destroy();
    if (this.levelText) this.levelText.destroy();
    if (this.shieldText) this.shieldText.destroy();
  }
}

