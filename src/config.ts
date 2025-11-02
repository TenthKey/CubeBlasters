// Game configuration constants
export const CONFIG = {
  // Canvas settings
  ASPECT_RATIO: 1.33, // width:height ratio
  PLAYFIELD_WIDTH: 1000,
  PLAYFIELD_HEIGHT: 750, // 1000/750 = 1.33
  
  // Ship settings
  SHIP_SIZE: 20, // Base size reference
  ROTATION_SPEED: Math.PI, // π rad/s = 1 rotation per 2 seconds
  THRUST_FORCE: 100.0,
  
  // Bullet settings
  MAX_BULLETS: 10,
  BULLET_SPEED: 400,
  BULLET_SIZE: 3,
  
  // Colors
  LINE_COLOR: 0x7ec8e3, // Light blue tint
  BACKGROUND_COLOR: 0x000000,
  
  // Physics
  BOUNCE_DAMPING: 1.0, // Perfectly elastic (no energy loss)
};

