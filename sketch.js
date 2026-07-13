let neonColours = [
  "#00ff40",
  "#72015b8e",
  "#013cff",
  "#350bf5",
  "#ffd500"
];

let shapeTotal = 90;
let canvasSize = 800;

function setup() {
  createCanvas(canvasSize, canvasSize);
  background("#050508");

  drawGrid();

  for (let i = 0; i < shapeTotal; i++) {
    let x = random(width);
    let y = random(height);

    let shapeSize = random(15, 100);
    let shapeType = floor(random(3));
    let selectedColour = random(neonColours);

    drawRandomShape(
      x,
      y,
      shapeSize,
      shapeType,
      selectedColour
    );
  }

  noLoop();
}

function drawGrid() {
  let spacing = 40;

  stroke(0, 245, 255, 25);
  strokeWeight(1);

  for (let x = 0; x <= width; x += spacing) {
    line(x, 0, x, height);
  }

  for (let y = 0; y <= height; y += spacing) {
    line(0, y, width, y);
  }
}

function drawRandomShape(x, y, shapeSize, shapeType, selectedColour) {
  push();

  translate(x, y);
  rotate(random(TWO_PI));

  drawingContext.shadowBlur = 15;
  drawingContext.shadowColor = selectedColour;

  stroke(selectedColour);
  strokeWeight(random(2, 6));
  noFill();

  if (shapeType === 0) {
    circle(0, 0, shapeSize);

  } else if (shapeType === 1) {
    rectMode(CENTER);
    square(0, 0, shapeSize);

  } else {
    triangle(
      0,
      -shapeSize / 2,
      -shapeSize / 2,
      shapeSize / 2,
      shapeSize / 2,
      shapeSize / 2
    );
  }

  drawingContext.shadowBlur = 0;

  pop();
}