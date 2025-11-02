import { CONFIG } from '../config';

export class Bullet {
  public x: number;
  public y: number;
  public velocityX: number;
  public velocityY: number;
  public size: number = CONFIG.BULLET_SIZE;
  public active: boolean = true;
  
  constructor(x: number, y: number, angle: number) {
    this.x = x;
    this.y = y;
    this.velocityX = Math.cos(angle) * CONFIG.BULLET_SPEED;
    this.velocityY = Math.sin(angle) * CONFIG.BULLET_SPEED;
  }
  
  update(delta: number): void {
    if (!this.active) return;
    
    this.x += this.velocityX * delta;
    this.y += this.velocityY * delta;
  }
  
  /**
   * Check if bullet is out of bounds
   */
  isOutOfBounds(playfieldWidth: number, playfieldHeight: number): boolean {
    return this.x < 0 || this.x > playfieldWidth || 
           this.y < 0 || this.y > playfieldHeight;
  }
}

