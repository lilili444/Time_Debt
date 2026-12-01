let click;

let s;
let m;
let h;

//let targetS;

function setup() {
  createCanvas(800, 600);
  click = true;
  targetS = 0;
}

function draw() {
  console.log(click);
  noStroke();

  if (click == true) {
    background(255);

    //button
    fill(245);
    circle(600, 400, 200);

    //Progress bar
    fill(245);
    rect(100, 100, 600, 5, 50);
    rect(100, 150, 300, 5, 50);
    rect(100, 200, 120, 5, 50);

    fill(0);

    //pausebutton
    fill(0);
    rect(560, 350, 20, 100, 50);
    rect(620, 350, 20, 100, 50);

    //second
    s = map(second(), 0, 59, 0, 600);
    //let targetS = lerp(targetS,s,0.1);
    rect(100, 100, s, 5, 50);

    //minute
    m = map(minute(), 0, 59, 0, 300);
    rect(100, 150, m, 5, 50);

    //hour
    h = map(hour(), 0, 24, 0, 120);
    rect(100, 200, h, 5, 50);
  } else {
    background(180, 0, 0);

    //button
    fill(25);
    circle(600, 400, 200);

    //Progress bar
    fill(25);
    rect(100, 100, 600, 5, 50);
    rect(100, 150, 300, 5, 50);
    rect(100, 200, 120, 5, 50);

    fill(255);
    //play
    stroke(255);
    strokeWeight(20);
    strokeJoin(ROUND);
    fill(255);
    triangle(575, 350, 575, 450, 650, 400);
    noStroke();

    //second
    s = s;
    rect(100, 100, s, 5, 50);

    //minute
    m = m;
    rect(100, 150, m, 5, 50);

    //hour
    h = h;
    rect(100, 200, h, 5, 50);
  }
}

function mousePressed() {
  d = dist(mouseX, mouseY, 600, 400);
  if (d <= 100) {
    click = !click;
  }
}


//draw cirle
//let cir
