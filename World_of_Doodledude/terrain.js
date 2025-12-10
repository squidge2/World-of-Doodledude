class terrain {
  constructor(size, xpos, ypos)
  {
    this.size = size;
    this.xpos = xpos;
    this.ypos = ypos;
    this.bounds = [-xpos,xpos,-ypos,ypos];
  }
  
  display(){
    rect(xpos,ypos);
  }
}