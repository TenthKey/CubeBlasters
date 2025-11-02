// Simple vector-style font renderer for text display
// Characters are drawn using straight lines (vector graphics style)

export class VectorFont {
  private scene: Phaser.Scene;
  private color: number;
  private scale: number;
  
  constructor(scene: Phaser.Scene, color: number = 0x7ec8e3, scale: number = 1) {
    this.scene = scene;
    this.color = color;
    this.scale = scale;
  }
  
  /**
   * Calculate the width of a text string without drawing it
   */
  getTextWidth(text: string, size: number = 24): number {
    const charWidth = size; // Letters are as wide as they are tall
    const spacing = size * 0.2 + 1; // Additional spacing between letters
    
    let width = 0;
    for (const char of text.toUpperCase()) {
      if (char === ' ') {
        width += charWidth * 0.5;
      } else {
        width += charWidth + spacing;
      }
    }
    
    // Remove the last spacing (no spacing after the last character)
    if (text.length > 0 && text[text.length - 1] !== ' ') {
      width -= spacing;
    }
    
    return width;
  }
  
  /**
   * Draw text using vector-style lines
   */
  drawText(x: number, y: number, text: string, size: number = 24): Phaser.GameObjects.Graphics {
    const graphics = this.scene.add.graphics();
    graphics.lineStyle(2, this.color, 1);
    
    let currentX = x;
    const charWidth = size; // Letters are as wide as they are tall
    const spacing = size * 0.2 + 1; // Additional spacing between letters (increased by 1 pixel)
    
    for (const char of text.toUpperCase()) {
      if (char === ' ') {
        currentX += charWidth * 0.5;
        continue;
      }
      
      this.drawChar(graphics, currentX, y, char, size);
      currentX += charWidth + spacing; // Add spacing after each letter
    }
    
    return graphics;
  }
  
  /**
   * Draw a single character using straight lines
   * Simplified vector font - each character is composed of straight segments
   */
  private drawChar(graphics: Phaser.GameObjects.Graphics, x: number, y: number, char: string, size: number): void {
    const w = size; // Letters are as wide as they are tall
    const h = size;
    const thick = 2;
    
    // Simple blocky character rendering
    switch (char) {
      case 'A':
        // Triangle top
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w/2, y);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x + w/4, y + h/2);
        graphics.lineTo(x + w*3/4, y + h/2);
        break;
      case 'B':
        // Left vertical line (full height) - aligned for both rectangles
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        // Top rectangle (shorter height and narrower width)
        const topRectHeight = h * 0.5; // Top rectangle ends at middle (h/2)
        const topRectWidth = w * 0.85; // Top rectangle is narrower
        const middleY = y + h/2; // Shared line between top and bottom rectangles
        // Top rectangle
        graphics.moveTo(x, y);
        graphics.lineTo(x + topRectWidth, y);
        graphics.moveTo(x, middleY);
        graphics.lineTo(x + topRectWidth, middleY);
        graphics.moveTo(x + topRectWidth, y);
        graphics.lineTo(x + topRectWidth, middleY);
        // Bottom rectangle (shares the middle line with top rectangle, full width)
        graphics.moveTo(x, middleY);
        graphics.lineTo(x + w, middleY);
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x + w, middleY);
        graphics.lineTo(x + w, y + h);
        break;
      case 'C':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case 'D':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x + w*0.7, y);
        graphics.lineTo(x + w, y + h/2);
        graphics.lineTo(x + w*0.7, y + h);
        graphics.lineTo(x, y + h);
        break;
      case 'E':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w*0.8, y + h/2);
        break;
      case 'F':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w*0.8, y + h/2);
        break;
      case 'G':
        // Top horizontal line
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        // Left vertical line
        graphics.lineTo(x, y + h);
        // Bottom horizontal line (extends fully to the right)
        graphics.lineTo(x + w, y + h);
        // Right vertical line from bottom (bottom right corner)
        graphics.moveTo(x + w, y + h);
        graphics.lineTo(x + w, y + h/2);
        // Middle horizontal line (connects to right vertical)
        graphics.moveTo(x + w, y + h/2);
        graphics.lineTo(x + w*0.7, y + h/2);
        break;
      case 'H':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        break;
      case 'I':
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case 'J':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        break;
      case 'K':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y + h/2);
        graphics.lineTo(x + w, y + h);
        break;
      case 'L':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case 'M':
        graphics.moveTo(x, y + h);
        graphics.lineTo(x, y);
        graphics.lineTo(x + w/2, y + h/2);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        break;
      case 'N':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y + h);
        break;
      case 'O':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x, y);
        break;
      case 'P':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h/2);
        break;
      case 'Q':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x, y);
        graphics.moveTo(x + w*0.6, y + h*0.6);
        graphics.lineTo(x + w, y + h);
        break;
      case 'R':
        // Left vertical line
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        // Top horizontal line
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        // Middle horizontal line
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        // Right vertical line (top half only)
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h/2);
        // Diagonal leg from middle to bottom right
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h);
        break;
      case 'S':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        graphics.moveTo(x + w, y + h/2);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        break;
      case 'T':
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        break;
      case 'U':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x + w, y);
        break;
      case 'V':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w/2, y + h);
        graphics.lineTo(x + w, y);
        break;
      case 'W':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w/2, y + h/2);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x + w, y);
        break;
      case 'X':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y + h);
        break;
      case 'Y':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w/2, y + h/2);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x + w/2, y + h/2);
        graphics.lineTo(x + w/2, y + h);
        break;
      case 'Z':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case '0':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x, y);
        break;
      case '1':
        // Numeral 1: vertical line with top diagonal and bottom horizontal base
        const oneCenterX = x + w * 0.65; // Slightly offset to the right
        // Main vertical line
        graphics.moveTo(oneCenterX, y);
        graphics.lineTo(oneCenterX, y + h);
        // Top diagonal serif (pointing downward from top of vertical line)
        graphics.moveTo(oneCenterX, y);
        graphics.lineTo(x + w * 0.3, y + h * 0.15);
        // Bottom horizontal base
        graphics.moveTo(x + w * 0.4, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case '2':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h/2);
        graphics.lineTo(x, y + h/2);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case '3':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w*0.8, y + h/2);
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case '4':
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        break;
      case '5':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        graphics.moveTo(x + w, y + h/2);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        break;
      case '6':
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        break;
      case '7':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w/2, y + h);
        break;
      case '8':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        break;
      case '9':
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        graphics.moveTo(x, y);
        graphics.lineTo(x, y + h/2);
        graphics.moveTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        break;
      case '.':
        // Period/dot
        graphics.moveTo(x + w/2, y + h*0.9);
        graphics.lineTo(x + w/2, y + h);
        break;
      case ',':
        // Comma
        graphics.moveTo(x + w/2, y + h*0.85);
        graphics.lineTo(x + w/2, y + h);
        graphics.lineTo(x + w*0.6, y + h);
        break;
      case ':':
        // Colon - two dots
        graphics.moveTo(x + w/2, y + h*0.3);
        graphics.lineTo(x + w/2, y + h*0.35);
        graphics.moveTo(x + w/2, y + h*0.65);
        graphics.lineTo(x + w/2, y + h*0.7);
        break;
      case ';':
        // Semicolon
        graphics.moveTo(x + w/2, y + h*0.3);
        graphics.lineTo(x + w/2, y + h*0.35);
        graphics.moveTo(x + w/2, y + h*0.65);
        graphics.lineTo(x + w/2, y + h);
        graphics.lineTo(x + w*0.6, y + h);
        break;
      case '!':
        // Exclamation mark
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h*0.7);
        graphics.moveTo(x + w/2, y + h*0.85);
        graphics.lineTo(x + w/2, y + h);
        break;
      case '?':
        // Question mark
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h*0.4);
        graphics.lineTo(x + w/2, y + h*0.4);
        graphics.moveTo(x + w/2, y + h*0.55);
        graphics.lineTo(x + w/2, y + h*0.7);
        graphics.moveTo(x + w/2, y + h*0.85);
        graphics.lineTo(x + w/2, y + h);
        break;
      case '-':
        // Hyphen/dash
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        break;
      case '_':
        // Underscore
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        break;
      case '/':
        // Forward slash
        graphics.moveTo(x, y + h);
        graphics.lineTo(x + w, y);
        break;
      case '\\':
        // Backslash
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y + h);
        break;
      case '(':
        // Left parenthesis
        graphics.moveTo(x + w*0.7, y);
        graphics.lineTo(x, y + h/2);
        graphics.lineTo(x + w*0.7, y + h);
        break;
      case ')':
        // Right parenthesis
        graphics.moveTo(x + w*0.3, y);
        graphics.lineTo(x + w, y + h/2);
        graphics.lineTo(x + w*0.3, y + h);
        break;
      case '[':
        // Left bracket
        graphics.moveTo(x + w*0.8, y);
        graphics.lineTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w*0.8, y + h);
        break;
      case ']':
        // Right bracket
        graphics.moveTo(x + w*0.2, y);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x + w*0.2, y + h);
        break;
      case '%':
        // Percent sign - diagonal line from bottom-left to top-right
        graphics.moveTo(x + w*0.1, y + h);
        graphics.lineTo(x + w*0.9, y);
        // Top circle (simplified as a box) - on the left side, larger
        graphics.moveTo(x + w*0.1, y);
        graphics.lineTo(x + w*0.35, y);
        graphics.lineTo(x + w*0.35, y + h*0.25);
        graphics.lineTo(x + w*0.1, y + h*0.25);
        graphics.lineTo(x + w*0.1, y);
        // Bottom circle (simplified as a box) - on the right side, larger
        graphics.moveTo(x + w*0.65, y + h*0.75);
        graphics.lineTo(x + w*0.9, y + h*0.75);
        graphics.lineTo(x + w*0.9, y + h);
        graphics.lineTo(x + w*0.65, y + h);
        graphics.lineTo(x + w*0.65, y + h*0.75);
        break;
      case '+':
        // Plus sign
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h);
        graphics.moveTo(x, y + h/2);
        graphics.lineTo(x + w, y + h/2);
        break;
      case '=':
        // Equals sign
        graphics.moveTo(x, y + h*0.35);
        graphics.lineTo(x + w, y + h*0.35);
        graphics.moveTo(x, y + h*0.65);
        graphics.lineTo(x + w, y + h*0.65);
        break;
      case '*':
        // Asterisk
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h);
        graphics.moveTo(x, y + h*0.3);
        graphics.lineTo(x + w, y + h*0.7);
        graphics.moveTo(x + w, y + h*0.3);
        graphics.lineTo(x, y + h*0.7);
        break;
      case '#':
        // Hash/pound sign
        graphics.moveTo(x, y + h*0.25);
        graphics.lineTo(x + w, y + h*0.25);
        graphics.moveTo(x, y + h*0.75);
        graphics.lineTo(x + w, y + h*0.75);
        graphics.moveTo(x + w*0.25, y);
        graphics.lineTo(x + w*0.25, y + h);
        graphics.moveTo(x + w*0.75, y);
        graphics.lineTo(x + w*0.75, y + h);
        break;
      case '$':
        // Dollar sign
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h);
        graphics.moveTo(x + w*0.3, y);
        graphics.lineTo(x + w*0.7, y);
        graphics.moveTo(x + w*0.3, y + h/2);
        graphics.lineTo(x + w*0.7, y + h/2);
        graphics.moveTo(x + w*0.3, y + h);
        graphics.lineTo(x + w*0.7, y + h);
        break;
      case '@':
        // At sign (simplified)
        graphics.moveTo(x + w, y);
        graphics.lineTo(x, y);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x + w, y + h*0.4);
        graphics.moveTo(x + w*0.3, y + h*0.4);
        graphics.lineTo(x + w*0.7, y + h*0.4);
        graphics.lineTo(x + w*0.7, y + h*0.6);
        graphics.lineTo(x + w*0.3, y + h*0.6);
        break;
      case '&':
        // Ampersand (simplified)
        graphics.moveTo(x + w*0.7, y);
        graphics.lineTo(x, y + h*0.3);
        graphics.lineTo(x, y + h*0.7);
        graphics.lineTo(x + w*0.3, y + h);
        graphics.lineTo(x + w*0.7, y + h);
        graphics.moveTo(x + w*0.7, y + h*0.6);
        graphics.lineTo(x + w, y + h*0.4);
        break;
      case '"':
        // Double quote
        graphics.moveTo(x + w*0.25, y);
        graphics.lineTo(x + w*0.25, y + h*0.3);
        graphics.moveTo(x + w*0.75, y);
        graphics.lineTo(x + w*0.75, y + h*0.3);
        break;
      case "'":
        // Single quote/apostrophe
        graphics.moveTo(x + w/2, y);
        graphics.lineTo(x + w/2, y + h*0.3);
        break;
      default:
        // Default: draw a box for unknown characters
        graphics.moveTo(x, y);
        graphics.lineTo(x + w, y);
        graphics.lineTo(x + w, y + h);
        graphics.lineTo(x, y + h);
        graphics.lineTo(x, y);
    }
    
    graphics.strokePath();
  }
}

