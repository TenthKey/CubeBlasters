import Phaser from 'phaser';
import { CONFIG } from '../config';
import { Ship } from '../entities/Ship';
import { Bullet } from '../entities/Bullet';
import { HUD } from '../ui/HUD';

export class GameScene extends Phaser.Scene {
  private ship!: Ship;
  private bullets: Bullet[] = [];
  private hud!: HUD;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private shiftKey!: Phaser.Input.Keyboard.Key;
  private gameGraphics!: Phaser.GameObjects.Graphics;
  private boundaryGraphics!: Phaser.GameObjects.Graphics;
  
  // Game state
  private score: number = 0;
  private level: number = 1;
  private shield: number = 100;
  
  // Playfield boundaries
  private playfieldWidth: number = CONFIG.PLAYFIELD_WIDTH;
  private playfieldHeight: number = CONFIG.PLAYFIELD_HEIGHT;
  // Border offsets to leave space for HUD and bottom margin
  private borderTop: number = 50; // Top border position (leaves space for HUD above)
  private borderBottom: number = 700; // Bottom border position (leaves space at bottom)
  
  // Thrust animation
  private thrustBlinkTimer: number = 0;
  private thrustVisible: boolean = false;
  
  constructor() {
    super({ key: 'GameScene' });
  }
  
  create(): void {
    // Set up playfield
    this.cameras.main.setBackgroundColor(CONFIG.BACKGROUND_COLOR);
    
    // Initialize ship at center of playable area
    const playableCenterX = this.playfieldWidth / 2;
    const playableCenterY = (this.borderTop + this.borderBottom) / 2;
    this.ship = new Ship(playableCenterX, playableCenterY);
    
    // Set up HUD
    this.hud = new HUD(this);
    this.hud.update(this.score, this.level, this.shield);
    
    // Set up input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.shiftKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
    
    // Graphics object will be recreated each frame to prevent dimming when moving fast
    this.gameGraphics = null as any; // Will be created in render()
    
    // Draw playfield boundaries (visible border)
    // Start border at x=0 to ensure proper centering
    this.boundaryGraphics = this.add.graphics();
    this.boundaryGraphics.lineStyle(2, CONFIG.LINE_COLOR, 1);
    const borderX = 0;
    const borderY = this.borderTop;
    const borderWidth = this.playfieldWidth;
    const borderHeight = this.borderBottom - this.borderTop;
    this.boundaryGraphics.strokeRect(
      borderX, 
      borderY, 
      borderWidth, 
      borderHeight
    );
  }
  
  update(time: number, delta: number): void {
    // Convert delta from milliseconds to seconds for physics calculations
    const deltaTime = delta / 1000;
    
    // Handle rotation
    if (this.cursors.left.isDown) {
      this.ship.rotateLeft(deltaTime);
    }
    if (this.cursors.right.isDown) {
      this.ship.rotateRight(deltaTime);
    }
    
    // Handle thrust
    this.ship.isThrustingForward = this.cursors.down.isDown;
    this.ship.isThrustingReverse = this.cursors.up.isDown;
    
    // Handle firing
    if (Phaser.Input.Keyboard.JustDown(this.shiftKey)) {
      if (this.bullets.length < CONFIG.MAX_BULLETS) {
        const tip = this.ship.getTipPosition();
        // Ship's tip points in the direction of (sin(rotation), -cos(rotation))
        // since at rotation 0, tip points up (negative Y)
        // For standard math cos/sin to work, we need rotation - π/2
        const bulletAngle = this.ship.rotation - Math.PI / 2;
        const bullet = new Bullet(tip.x, tip.y, bulletAngle);
        // Add ship's velocity to bullet velocity so bullets inherit ship's motion
        bullet.velocityX += this.ship.velocityX;
        bullet.velocityY += this.ship.velocityY;
        this.bullets.push(bullet);
      }
    }
    
    // Update ship (position update happens in ship.update)
    this.ship.update(deltaTime);
    
    // Check wall collisions for ship
    this.handleShipWallCollisions();
    
    // Update bullets and remove inactive ones
    this.bullets = this.bullets.filter(bullet => {
      bullet.update(deltaTime);
      
      // Remove bullets that are out of bounds (using border positions)
      // Check if bullet is outside the playable area
      if (bullet.x < 0 || bullet.x > this.playfieldWidth ||
          bullet.y < this.borderTop || bullet.y > this.borderBottom) {
        return false;
      }
      return true;
    });
    
    // Update HUD
    this.hud.update(this.score, this.level, this.shield);
    
    // Render everything
    this.render();
  }
  
  private handleShipWallCollisions(): void {
    // Check actual ship vertices against walls for precise collision
    const vertices = this.ship.getVertices();
    let bounced = false;
    
    // Find the actual extents of the ship (excluding thrust animation)
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    
    for (const vertex of vertices) {
      minX = Math.min(minX, vertex.x);
      maxX = Math.max(maxX, vertex.x);
      minY = Math.min(minY, vertex.y);
      maxY = Math.max(maxY, vertex.y);
    }
    
    // Left wall
    if (minX < 0) {
      const overlap = 0 - minX;
      this.ship.x += overlap;
      this.ship.bounceOffWall(1, 0); // Normal pointing right
      bounced = true;
    }
    
    // Right wall
    if (maxX > this.playfieldWidth) {
      const overlap = maxX - this.playfieldWidth;
      this.ship.x -= overlap;
      this.ship.bounceOffWall(-1, 0); // Normal pointing left
      bounced = true;
    }
    
    // Top wall (use borderTop instead of 0)
    if (minY < this.borderTop) {
      const overlap = this.borderTop - minY;
      this.ship.y += overlap;
      this.ship.bounceOffWall(0, 1); // Normal pointing down
      bounced = true;
    }
    
    // Bottom wall (use borderBottom instead of playfieldHeight)
    if (maxY > this.borderBottom) {
      const overlap = maxY - this.borderBottom;
      this.ship.y -= overlap;
      this.ship.bounceOffWall(0, -1); // Normal pointing up
      bounced = true;
    }
  }
  
  private render(): void {
    // Destroy previous graphics object to prevent dimming when moving fast
    if (this.gameGraphics) {
      this.gameGraphics.destroy();
    }
    
    // Create fresh graphics object each frame
    this.gameGraphics = this.add.graphics();
    this.gameGraphics.setBlendMode(Phaser.BlendModes.NORMAL);
    this.gameGraphics.setAlpha(1);
    
    // Set line style with full opacity
    this.gameGraphics.lineStyle(2, CONFIG.LINE_COLOR, 1.0);
    
    // Draw ship
    const vertices = this.ship.getVertices();
    this.gameGraphics.moveTo(vertices[0].x, vertices[0].y);
    for (let i = 1; i < vertices.length; i++) {
      this.gameGraphics.lineTo(vertices[i].x, vertices[i].y);
    }
    this.gameGraphics.closePath();
    this.gameGraphics.strokePath();
    
    // Draw thrust animation if active
    if (this.ship.isThrustingForward || this.ship.isThrustingReverse) {
      this.thrustBlinkTimer += 1;
      if (this.thrustBlinkTimer > 3) { // Faster blinking (was 10, now 3)
        this.thrustVisible = !this.thrustVisible;
        this.thrustBlinkTimer = 0;
      }
      
      if (this.thrustVisible) {
        const cos = Math.cos(this.ship.rotation);
        const sin = Math.sin(this.ship.rotation);
        
        // Forward thrust: lines emerge from bottom corners (narrower)
        // Reverse thrust: lines emerge from top corners (wider)
        let corners: { left: { x: number; y: number }, right: { x: number; y: number } };
        
        if (this.ship.isThrustingForward) {
          const bottomCorners = this.ship.getTrapezoidBottomCorners();
          corners = {
            left: bottomCorners.bottomLeft,
            right: bottomCorners.bottomRight
          };
        } else {
          const topCorners = this.ship.getTrapezoidTopCorners();
          corners = {
            left: topCorners.topLeft,
            right: topCorners.topRight
          };
        }
        
        // Lines extend horizontally (perpendicular to ship's facing direction)
        // Direction perpendicular to ship's facing direction (90 degrees rotated)
        const horizontalCos = sin; // Perpendicular direction (90 degrees clockwise)
        const horizontalSin = -cos;
        
        // Calculate the center point between the two corners
        const cornerCenterX = (corners.left.x + corners.right.x) / 2;
        const cornerCenterY = (corners.left.y + corners.right.y) / 2;
        
        // Calculate perpendicular distance from ship center to corner center line
        const perpDistFromShip = (cornerCenterX - this.ship.x) * horizontalCos + (cornerCenterY - this.ship.y) * horizontalSin;
        // Forward thrust needs offset in opposite direction (away from ship), reverse thrust uses smaller offset
        const cornerOffset = this.ship.isThrustingForward ? -3 : 3;
        const perpOffset = perpDistFromShip + cornerOffset;
        
        // Base position on perpendicular line (same for both lines)
        const baseX = this.ship.x + perpOffset * horizontalCos;
        const baseY = this.ship.y + perpOffset * horizontalSin;
        
        // Calculate left/right offset using the ship's facing direction (perpendicular to horizontal)
        // Distance from corner center to each corner along ship's facing direction
        const leftOffsetAlongFacing = (corners.left.x - cornerCenterX) * cos + (corners.left.y - cornerCenterY) * sin;
        const rightOffsetAlongFacing = (corners.right.x - cornerCenterX) * cos + (corners.right.y - cornerCenterY) * sin;
        
        const lineLength = 10;
        
        // Direction multiplier: forward thrust points negative, reverse thrust points positive
        const directionMultiplier = this.ship.isThrustingForward ? -1 : 1;
        
        // Left line: offset left along ship's facing direction
        const line1StartX = baseX + leftOffsetAlongFacing * cos;
        const line1StartY = baseY + leftOffsetAlongFacing * sin;
        const line1EndX = line1StartX + directionMultiplier * lineLength * horizontalCos;
        const line1EndY = line1StartY + directionMultiplier * lineLength * horizontalSin;
        
        // Right line: offset right along ship's facing direction
        const line2StartX = baseX + rightOffsetAlongFacing * cos;
        const line2StartY = baseY + rightOffsetAlongFacing * sin;
        const line2EndX = line2StartX + directionMultiplier * lineLength * horizontalCos;
        const line2EndY = line2StartY + directionMultiplier * lineLength * horizontalSin;
        
        // Brighter lines with full opacity
        this.gameGraphics.lineStyle(2, CONFIG.LINE_COLOR, 1);
        this.gameGraphics.moveTo(line1StartX, line1StartY);
        this.gameGraphics.lineTo(line1EndX, line1EndY);
        this.gameGraphics.moveTo(line2StartX, line2StartY);
        this.gameGraphics.lineTo(line2EndX, line2EndY);
        this.gameGraphics.strokePath();
      }
    } else {
      this.thrustBlinkTimer = 0;
      this.thrustVisible = false;
    }
    
    // Draw bullets
    this.gameGraphics.fillStyle(CONFIG.LINE_COLOR, 1);
    this.gameGraphics.lineStyle(2, CONFIG.LINE_COLOR, 1);
    this.bullets.forEach(bullet => {
      if (bullet.active) {
        this.gameGraphics.fillCircle(bullet.x, bullet.y, bullet.size);
        this.gameGraphics.strokeCircle(bullet.x, bullet.y, bullet.size);
      }
    });
  }
}

