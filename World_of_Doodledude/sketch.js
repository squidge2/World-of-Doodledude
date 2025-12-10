let drawnGround = [];
let actors = [];

function setup() {
  createCanvas(800, 800);

  rectMode(CENTER);
  fill(0);

  actors.push(new character(100, 400, 0));
}

function draw() {
  background(220);

  controlX = mouseX;
  controlY = mouseY;
  noStroke();

  for (let i = 0; i < drawnGround.length; i++) {
    drawnGround[i].display();
    //print(drawnGround[i].getBounds());
  }

  for (let i = 0; i < actors.length; i++) {
    actors[i].act();
  }
}

function mouseDragged() {
  drawnGround.push(new terrain(10, controlX, controlY));
  //newTerrain.display();
}

class terrain {
  constructor(size, xpos, ypos) {
    this.size = size;
    this.xpos = xpos;
    this.ypos = ypos;
    this.hitbox = new hitbox(xpos, ypos, size, size);
  }

  display() {
    fill(0);
    square(this.xpos, this.ypos, this.size);
    fill(255, 0, 0, 100);
  }
}

class character {
  constructor(size, xpos, ypos) {
    this.size = size;
    this.xpos = xpos;
    this.ypos = ypos;
    this.hitbox = new hitbox(xpos, ypos, size, size);
    this.velocityY = 0;
    this.onGround = false;
  }

  display() {
    fill(0);
    square(this.xpos, this.ypos, this.size);
    fill(255, 0, 0, 100);
  }

  act() {
    this.velocityY += 0.5;
    this.ypos += this.velocityY;
    this.hitbox.update(this.xpos, this.ypos);

    for (let i = 0; i < drawnGround.length; i++) {
      this.onGround = this.hitbox.isColliding(drawnGround[i].hitbox);
    }
    if (this.onGround) {
      this.ypos -= this.velocityY;
      this.velocityY = 0;
      //print("tick!");
    }
    
    if (keyCode == UP_ARROW)
      {
        this.velocityY -= 8; 
      }
    

    this.display();
  }

  isColliding() {
    for (let i = 0; i < drawnGround.length; i++) {
      let collider = drawnGround[i].getBounds();
    }
    return false;
  }
}

class hitbox {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  update(x, y) {
    this.x = x;
    this.y = y;
  }

  isColliding(collider) {
    if (
      this.x - this.w / 2 < collider.x + collider.w / 2 &&
      this.x + this.w / 2 > collider.x - collider.w / 2 &&
      this.y - this.h / 2 < collider.y + collider.h / 2 &&
      this.y + this.h / 2 > collider.y - collider.h / 2
    ) {
      return true;
    }
    return false;
  }
}
