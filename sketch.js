kfaceW = 300; 
kfaceH = 250;
eyeOuter = 50;
pupil = 35;
eyeOffsetX = 50;
eyeOffsetY = 50;

colors  = ["#ADD8E6","#CCCCFF","#FFDAE9","#ED7A9B","#C21E56","#C40234"];
colors2 = ["#FBCEB1","#AB274F","#FFF8E7","#F8F8FF"];
bgColors = ["#FFF0F5","#F0FFF0","#F5F5DC","#E6E6FA","#F0FFFF","#FFFFE0"];

faceC  = colors[0];
blushC = colors2[0];
bgC    = bgColors[0];   


go = false;

function randomeyesandcolor(){
  
  keyeOuter   = int(random(38, 72));
  kpupil      = int(random(18, 52));
  keyeOffsetX = int(random(38, 72));   
  keyeOffsetY = int(random(28, 62));  
  faceC  = random(colors);   
  blushC = random(colors2);  
  bgC    = random(bgColors); 
}

function setup() {
  createCanvas(500, 500);
  angleMode(DEGREES);
  
  randomeyesandcolor();
}

function draw() {
  background('#BDEEFF');
  
  kitty1(width/2, height/2);
  
  if(go){
   randomeyesandcolor();  
  } 

  // write
noStroke(); 
fill(0); 
textSize(20);
text(`Hold 'c' to randomize kitty!`,30,450);
text('Use the mouse to make kitty look around',30,470)
}


function keyPressed(){
  if(key == "c"){
    go = true;
  }
}
function keyReleased(){
  if(key == "c")
    go = false;
}

function kitty1(x,y){
  
  noStroke();
  
  
  // face
  push();
  fill(faceC);
  ellipse(x, y, kfaceW, kfaceH);
  pop();
  
   push();
  fill(blushC);
  ellipse(x - 90, y + 30, 40, 20);
  ellipse(x + 90, y + 30, 40, 20);
  pop();
  
  
  // eyes 
  push();
  fill("white");
  ellipse(x - keyeOffsetX, y - keyeOffsetY, keyeOuter, keyeOuter);
  ellipse(x + keyeOffsetX, y - keyeOffsetY, keyeOuter, keyeOuter);
  pop();
  
  
  // pupils
  push();
  fill("black");
  let moveRange = (keyeOuter - kpupil) / 4;
  let offsetX = map(mouseX, 0, width, -moveRange, moveRange);
  let offsetY = map(mouseY, 0, height, -moveRange, moveRange);
  ellipse(x - keyeOffsetX + offsetX, y - keyeOffsetY + offsetY, kpupil, kpupil);
  ellipse(x + keyeOffsetX + offsetX, y - keyeOffsetY + offsetY, kpupil, kpupil);
  pop();
  
  
  // nose
  push();
  fill("black"); stroke("black");
  triangle(x, y + 20, x + 20, y, x - 20, y);
  pop();
  
  
  // mouth
  push();
  noFill(); stroke("black"); strokeWeight(12);
  arc(x, y + 50, 150, 90, 0, 180);
  strokeWeight(4);
  line(x, y + 18, x, y + 60);
  pop();

  
  // whiskers
  push();
  stroke("black"); strokeWeight(4);
  line(x - kfaceW/2 + 20, y,             x - kfaceW/2 - 70, y);
  line(x - kfaceW/2 + 20, y - 35,        x - kfaceW/2 - 55, y - 60);
  line(x - kfaceW/2 + 20, y + 35,        x - kfaceW/2 - 55, y + 60);
  line(x + kfaceW/2 - 20, y,             x + kfaceW/2 + 70, y);
  line(x + kfaceW/2 - 20, y - 35,        x + kfaceW/2 + 55, y - 60);
  line(x + kfaceW/2 - 20, y + 35,        x + kfaceW/2 + 55, y + 60);
  pop();

  
  // ears 
  push();
  fill(faceC); stroke(faceC); strokeWeight(10);
  
let lx1 = x - kfaceW * 0.35;   
let ly1 = y - kfaceH/2 - 80;   

let lx2 = x - kfaceW * 0.35 - 40; 
let ly2 = y - kfaceH/2 + 35;      

let lx3 = x - kfaceW * 0.35 + 40; 
let ly3 = y - kfaceH/2 + 10;      

triangle(lx1, ly1, lx2, ly2, lx3, ly3);

// Right ear
let rx1 = x + kfaceW * 0.35;   // tip x
let ry1 = y - kfaceH/2 - 80;   // tip y

let rx2 = x + kfaceW * 0.35 - 40; // base left x
let ry2 = y - kfaceH/2 + 10;      // base left y

let rx3 = x + kfaceW * 0.35 + 40; // base right x
let ry3 = y - kfaceH/2 + 35;      // base right y
triangle(rx1, ry1, rx2, ry2, rx3, ry3);
}