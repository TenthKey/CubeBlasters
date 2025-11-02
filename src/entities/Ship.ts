import { CONFIG } from '../config';

export class Ship {
  public x: number;
  public y: number;
  public rotation: number = 0; // Pointing upward (0 degrees)
  public velocityX: number = 0;
  public velocityY: number = 0;
  public isThrustingForward: boolean = false;
  public isThrustingReverse: boolean = false;
  public size: number = CONFIG.SHIP_SIZE;
  
  // Ship geometry properties
  private triangleSide: number;
  private triangleBase: number;
  private trapezoidWidth: number; // Top width of trapezoid
  private trapezoidBottomWidth: number; // Bottom width of trapezoid
  private trapezoidHeight: number;
  
  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    
    // Calculate dimensions based on ship size
    this.triangleSide = this.size;
    this.triangleBase = this.size * 0.5; // Half the side length
    this.trapezoidWidth = this.size * 1.15; // Top width slightly wider than triangle side length
    this.trapezoidBottomWidth = this.size * 0.8625; // Bottom is narrower (75% of wider top)
    this.trapezoidHeight = this.size * 0.3; // Thin trapezoid
  }
  
  /**
   * Get ship vertices for rendering and collision detection
   */
  getVertices(): { x: number; y: number }[] {
    const cos = Math.cos(this.rotation);
    const sin = Math.sin(this.rotation);
    
    // Triangle vertices (pointing upward in default rotation)
    // Triangle tip is at the top (front of ship)
    const tipX = 0;
    const tipY = -this.triangleSide;
    
    // Base corners of triangle
    const baseLeftX = -this.triangleBase / 2;
    const baseLeftY = 0;
    const baseRightX = this.triangleBase / 2;
    const baseRightY = 0;
    
    // Trapezoid vertices (below triangle base)
    // Trapezoid's top edge matches triangle side length
    // Triangle base is centered on trapezoid's top edge
    const trapTopLeftX = -this.trapezoidWidth / 2;
    const trapTopLeftY = 0;
    const trapTopRightX = this.trapezoidWidth / 2;
    const trapTopRightY = 0;
    
    // Trapezoid bottom corners (narrower than top, centered)
    const trapBottomLeftX = -this.trapezoidBottomWidth / 2;
    const trapBottomLeftY = this.trapezoidHeight;
    const trapBottomRightX = this.trapezoidBottomWidth / 2;
    const trapBottomRightY = this.trapezoidHeight;
    
    // Rotate all points
    const rotate = (px: number, py: number) => ({
      x: this.x + px * cos - py * sin,
      y: this.y + px * sin + py * cos
    });
    
    // Return vertices in order to create continuous ship shape:
    // Tip -> Base left -> Trap top left (wider) -> Trap bottom left -> 
    // Trap bottom right -> Trap top right -> Base right -> Tip
    return [
      rotate(tipX, tipY),
      rotate(baseLeftX, baseLeftY),
      rotate(trapTopLeftX, trapTopLeftY),
      rotate(trapBottomLeftX, trapBottomLeftY),
      rotate(trapBottomRightX, trapBottomRightY),
      rotate(trapTopRightX, trapTopRightY),
      rotate(baseRightX, baseRightY),
    ];
  }
  
  /**
   * Get the tip position (where bullets fire from)
   */
  getTipPosition(): { x: number; y: number } {
    const tipX = 0;
    const tipY = -this.triangleSide;
    const cos = Math.cos(this.rotation);
    const sin = Math.sin(this.rotation);
    
    return {
      x: this.x + tipX * cos - tipY * sin,
      y: this.y + tipX * sin + tipY * cos
    };
  }
  
  /**
   * Get trapezoid corner positions for thrust animation
   */
  getTrapezoidTopCorners(): { topLeft: { x: number; y: number }, topRight: { x: number; y: number } } {
    const cos = Math.cos(this.rotation);
    const sin = Math.sin(this.rotation);
    
    // Trapezoid's wide corners (at the edges of the trapezoid's top edge)
    const topLeftX = -this.trapezoidWidth / 2;
    const topLeftY = 0;
    const topRightX = this.trapezoidWidth / 2;
    const topRightY = 0;
    
    const rotate = (px: number, py: number) => ({
      x: this.x + px * cos - py * sin,
      y: this.y + px * sin + py * cos
    });
    
    return {
      topLeft: rotate(topLeftX, topLeftY),
      topRight: rotate(topRightX, topRightY)
    };
  }
  
  /**
   * Get trapezoid bottom corner positions for thrust animation
   */
  getTrapezoidBottomCorners(): { bottomLeft: { x: number; y: number }, bottomRight: { x: number; y: number } } {
    const cos = Math.cos(this.rotation);
    const sin = Math.sin(this.rotation);
    
    // Trapezoid's narrow corners (at the edges of the trapezoid's bottom edge)
    const bottomLeftX = -this.trapezoidBottomWidth / 2;
    const bottomLeftY = this.trapezoidHeight;
    const bottomRightX = this.trapezoidBottomWidth / 2;
    const bottomRightY = this.trapezoidHeight;
    
    const rotate = (px: number, py: number) => ({
      x: this.x + px * cos - py * sin,
      y: this.y + px * sin + py * cos
    });
    
    return {
      bottomLeft: rotate(bottomLeftX, bottomLeftY),
      bottomRight: rotate(bottomRightX, bottomRightY)
    };
  }
  
  /**
   * Update ship physics
   */
  update(delta: number): void {
    // Store rotation at start of frame to ensure consistent thrust direction
    const rotationAtStart = this.rotation;
    
    // Apply thrust if active (using rotation at start of frame to prevent shifting)
    // Ship points upward at rotation 0, so forward direction is (sin(rotation), -cos(rotation))
    if (this.isThrustingForward) {
      const thrustX = Math.sin(rotationAtStart) * CONFIG.THRUST_FORCE * delta;
      const thrustY = -Math.cos(rotationAtStart) * CONFIG.THRUST_FORCE * delta;
      this.velocityX += thrustX;
      this.velocityY += thrustY;
    }
    
    if (this.isThrustingReverse) {
      const thrustX = -Math.sin(rotationAtStart) * CONFIG.THRUST_FORCE * delta;
      const thrustY = Math.cos(rotationAtStart) * CONFIG.THRUST_FORCE * delta;
      this.velocityX += thrustX;
      this.velocityY += thrustY;
    }
    
    // Update position based on velocity (no max speed limit)
    this.x += this.velocityX * delta;
    this.y += this.velocityY * delta;
  }
  
  /**
   * Rotate ship left (counterclockwise)
   */
  rotateLeft(delta: number): void {
    this.rotation -= CONFIG.ROTATION_SPEED * delta;
  }
  
  /**
   * Rotate ship right (clockwise)
   */
  rotateRight(delta: number): void {
    this.rotation += CONFIG.ROTATION_SPEED * delta;
  }
  
  /**
   * Handle wall bounce (elastic collision)
   */
  bounceOffWall(normalX: number, normalY: number): void {
    // Reflect velocity across the normal
    const dot = this.velocityX * normalX + this.velocityY * normalY;
    this.velocityX -= 2 * dot * normalX;
    this.velocityY -= 2 * dot * normalY;
  }
}

