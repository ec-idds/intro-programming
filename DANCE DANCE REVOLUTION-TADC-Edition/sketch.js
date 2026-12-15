/*******************************************
 * A0: Assignment
 * Daphne Quinom <quinomlopezd@emmanuel.edu>
 * 14 december 2026
 ******************************************/

let song;
let backgroundImg;
let pomni1Img;
let pomni2Img;
let pomni3Img;
let pomni4Img;
let pomniImg;

let startImg;
let showImage = true;

let arrowDisplayLImg;
let arrowDisplayDImg;
let arrowDisplayUImg;
let arrowDisplayRImg;

let arrow1Img;
let arrow2Img;
let arrow3Img;
let arrow4Img;

let musicPattern = [2, 4, 1, 1, 3, 2, 4, 1, 3, 3, 2, 4, 1, 3, 2, 1, 4, 3, 3, 2, 4, 3, 3, 2, 4, 3, 2, 1, 4, 3, 3, 2, 3, 2, 1, 4, 3, 3, 2, 3, 2, 1, 4, 3, 3, 2, 4, 3, 3, 2, 4, 1, 1, 3, 2, 4, 1, 3, 3, 2, 4, 1, 3, 2, 1, 4, 3, 3, 2, 4, 3, 3, 2, 4, 3, 2, 1, 4, 3, 3, 2, 1, 1, 3, 2, 4, 1, 3, 4, 1, 1, 3, 2, 4, 1, 3, 2, 4, 3, 2, 1, 4, 3, 2, 3, 2, 2, 2, 2, 1, 4, 1, 4, 3, 3, 3, 3, 1, 4, 1, 4, 2, 3, 2, 3, 1, 4, 1, 4];
let gameArrows = [];
let patternIndex = 0; //keeps track of the arrows comming up, the position 
let timer = 0;
let score = 0;
let feedback = "";
let gameOver = false;

function preload() {
  song = loadSound('01 Rakata.mp3');
  backgroundImg = loadImage('BACKGROUND/TADC.jpg');

  pomni1Img = loadImage('POMNI/pomni_1.png');
  pomni2Img = loadImage('POMNI/pomni_2.png');
  pomni3Img = loadImage('POMNI/pomni_3.png');
  pomni4Img = loadImage('POMNI/pomni_4.png');

  startImg = loadImage("buttons/start.png");

  arrowDisplayLImg = loadImage('ARROWS/screenLeft.png');
  arrowDisplayDImg = loadImage('ARROWS/screenDown.png');
  arrowDisplayUImg = loadImage('ARROWS/screenUp.png');
  arrowDisplayRImg = loadImage('ARROWS/screenRight.png');
  arrow1Img = loadImage('ARROWS/leftArrow.png');
  arrow2Img = loadImage('ARROWS/downArrow.png');
  arrow3Img = loadImage('ARROWS/pink arrow.png');
  arrow4Img = loadImage('ARROWS/rightArrow.png');
}

function setup() {
  createCanvas(600, 800);
  pomni1Img.resize(400, 0);
  pomni2Img.resize(600, 0);
  pomni3Img.resize(500, 0);
  pomni4Img.resize(500, 0);
  pomniImg = pomni1Img; // images being displayed is loaded here, when running the code
}

function draw() {
  background(200);
  image(backgroundImg, 0, 0, 600, 800);

  image(pomniImg, 0, height - pomniImg.height);

  image(arrowDisplayLImg, 58, 50, 100, 100);

  image(arrowDisplayDImg, 188, 50, 100, 100);

  image(arrowDisplayUImg, 318, 50, 100, 100);

  image(arrowDisplayRImg, 438, 50, 100, 100);

  // makes the arrows appear when the game is started by clicking start
  if(showImage === true) {
    image(startImg, (width / 2) - 105, 400, 200, 200);

  }

  // makes the arrows appear when the game is started by clicking start
  if(showImage === false && gameOver === false) {

    timer++;

    if(timer >= 40 && patternIndex < musicPattern.length) { // counter: a lil delay so not alll arrows comes up all at once
      createArrow();
      patternIndex++; //goes to next position on list to make next arrow
      timer = 0; //resets timer counter to count again to 40
    }
  }

  //moves the arrows up
  for(let i = 0; i < gameArrows.length; i++) {
    gameArrows[i].y -= gameArrows[i].speed; //decreases y to move arrow up on screen
    image(gameArrows[i].directionImg,
      gameArrows[i].x,
      gameArrows[i].y, 100, 100);

    //remove the arrow if player misses it
    if(gameArrows[i].y < 10) {
      gameArrows.splice(i, 1); //remove it from list and go to next thing
      feedback = "MISS";
      i--;
    }

  }

  // check if the pattern ends to end the game
  if(patternIndex === musicPattern.length && gameArrows.length === 0) { //checks if it went through the whole list of arrows and patterns
    gameOver = true;
    song.stop();
  }

  // display the score
  fill(225);
  textSize(30);
  text("SCORE:" + score, 20, 35);

  // display how well the player did

  textSize(40);

  if(feedback === "PERFECT") {
    fill("green");
  }

  if(feedback === "Good") {
    fill("cyan");
  }

  if(feedback === "OK") {
    fill("pink");
  }

  if(feedback === "MISS") {
    fill("red");
  }
  text(feedback, 220, 200);

  // game over
  if(gameOver === true) {
    fill(0, 0, 0, 180); // transparent rectangle
    rect(0, 0, 600, 800);

    fill(255);
    textSize(45);
    text("GAME OVER", 155, 300);

    textSize(30);
    text("Final Score:" + score, 180, 370);

    image(startImg, (width / 2) - 105, 400, 200, 200);
  }
}

function mousePressed() {
  if(mouseX >= 200 && mouseX <= 393 && mouseY >= 465 && mouseY <= 516) {
    // rests back everything to zero
    score = 0;
    feedback = "";
    timer = 0;
    patternIndex = 0;
    gameArrows = [];

    pomniImg = pomniImg;

    if(!song.isPlaying()) {
      song.play();
    }
    showImage = false;
    gameOver = false;
  }
}

// create arrows

function createArrow() { //arrow object
  let gameArrow = {
    direction: musicPattern[patternIndex], // # associated with the direction
    directionImg: arrow1Img,
    x: 0,
    y: 800,
    speed: 7
  };

  if(gameArrow.direction === 1) {
    gameArrow.directionImg = arrow1Img;
    gameArrow.x = 58;
  }

  if(gameArrow.direction === 2) {
    gameArrow.directionImg = arrow2Img;
    gameArrow.x = 188;
  }

  if(gameArrow.direction === 3) {
    gameArrow.directionImg = arrow3Img;
    gameArrow.x = 318;
  }

  if(gameArrow.direction === 4) {
    gameArrow.directionImg = arrow4Img;
    gameArrow.x = 438;
  }
  gameArrows.push(gameArrow); //pushes the arrow object created to gameArrows array

}

function keyPressed(event) {
  if(event.repeat === true) { // if repeated keys are pressed, it wont effect the game
    return false;
  }

  if(showImage === false && gameOver === false) {

    if(keyCode === LEFT_ARROW) {
      checkArrow(1);
    }
    if(keyCode === RIGHT_ARROW) {
      checkArrow(4);
    }

    if(keyCode === UP_ARROW) {
      checkArrow(3);
    }
    if(keyCode === DOWN_ARROW) {
      checkArrow(2);
    }

  }
}

// check if the player hits the arrow in the specific areas for point
function checkArrow(direction) {

  for(let i = 0; i < gameArrows.length; i++) {
    let distance = abs(gameArrows[i].y - 50); // when adding decimals causes some problmes, abs(), makes it a whole number when adding and makes the number positive

    if(gameArrows[i].direction === direction && distance <= 40) {

      if(distance <= 10) {
        score += 100;
        feedback = "PERFECT";
        pomniImg = pomni1Img;
      } else if(distance <= 25) {
        score += 75;
        feedback = "GOOD";
        pomniImg = pomni2Img;
      } else {
        score += 50;
        feedback = "OK";
        pomniImg = pomni3Img;
      }
      gameArrows.splice(i, 1);
      return;
    }
  }
  feedback = "MISS";
  pomniImg = pomni4Img;

}