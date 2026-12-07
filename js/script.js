/**
 * Strange Aeons
 * Yannick Hantaniaina
 *
 * A small top-down game inspired by H.P. Lovecraft's The Call of Cthulhu.
 * You are the entity that buried Cthulhu the first time, and you forgot how.
 * Lead every sailor to a memory shrine so they forget the call, then return to R'lyeh at the pole and bury him again before the stars align.
 * 
 * Controls:
 * - WASD or arrow keys to move
 * - ENTER to read the dialogue, make sailors forget at a shrine, and sink R'lyeh
 *
 * Uses:
 * p5.js https://p5js.org
 * Pixelify Sans font (SIL Open Font License)
 * The Call of Cthulhu by H.P. Lovecraft
 *
 */

"use strict";


/*
* Variable initialisation
*/

//constants 
const REACH = 120;     // how far the entity bends the grid
const STRENGTH = 60;   // how strong the pull is
const DURATION = 60000;
const CLOCKSTARS = [
    { radius: 125, turns: 0.5 },  // starts half a turn away
    { radius: 150, turns: 0.25 }, // a quarter turn away
    { radius: 175, turns: -0.4 }, // negative comes from the other side
];
const PIXEL = 20;
//simple variables 
let cthulu;
let entity = {
    //movement and placement.
    x: 200,
    y: 200,

    //size
    size: 40,
    sanity: 400
};
let shrine;
let shrines = [];
let sailors = [];
let star1;
let star2;
let gameOver;
let sanityBar;
let ring;
let pixelFont;
let introTime = null;
let startTime = null;
let gameOverTime = null;
let grabbed = [entity];
let rlyehAlpha = 255;
let fakeSailors = [];
let story;
let dialogueLine = 0;

//----------------------------------------------------------------------------------
/**
 * Creates the canvas and sets up the game.
*/
async function setup() {
    createCanvas(windowWidth, windowHeight);
    entity.y = height / 2;
    placeShrines();
    placeSailors();
    imageMode(CENTER);
    noSmooth();
    cthulu = await loadImage('./assets/images/cthulu.png');
    shrine = await loadImage('./assets/images/shrine.png');
    star1 = await loadImage('./assets/images/star1.png');
    star2 = await loadImage('./assets/images/star2.png');
    gameOver = await loadImage('./assets/images/game-over.png');
    sanityBar = await loadImage('./assets/images/sanity-bar.png');
    ring = await loadImage('./assets/images/ring.png');
    pixelFont = await loadFont('./assets/fonts/PixelifySans.ttf');
    story = await loadJSON('./data/story.json');

}
//----------------------------------------------------------------------------
/**
 * Draws everything
*/
function draw() {
    // cover page
    if (introTime === null) {
        background('black');
        push();
        textFont(pixelFont);
        textAlign(CENTER, CENTER);
        push();
        fill('red');
        noStroke();
        textSize(100);
        text('STRANGE AEONS', width / 2, height / 3);
        pop();
        fill('grey');
        textSize(18);
        text('WASD to move\nENTER to interact or sink.', width / 2, height / 2);
        textSize(15);
        text('Creative Computation Project\n Yannick Hantaniaina\nFall 2026', width / 2, height / 5 * 4);
        pop();
        return;
    }

    // intro
    if (startTime === null) {
        background('black');

        drawDialogue(story.intro);

        //fades in from the cover page
        if (millis() - introTime < 1000) {
            push();
            noStroke();
            fill(0, map(millis() - introTime, 0, 1000, 255, 0));
            rect(0, 0, width, height);
            pop();
        }
        return;
    }

    //var
    if (sink()) rlyehAlpha = max(rlyehAlpha - 2, 0);
    //Draws the background 
    background('black');
    starsBg();
    grid(rlyehAlpha);
    rlyeh(rlyehAlpha);

    //Entity Related behavior
    keyEntity();
    drawEntity();

    //shrines
    drawShrine(rlyehAlpha);

    //sailors 
    drawSailors(sailors);
    drawSailors(fakeSailors, [139, 0, 0, rlyehAlpha]);
    placeFakeSailors();

    //grab sailors 
    grab(sailors);
    moveGrabbed(grabbed);

    //sanity bar
    drawBar(entity.sanity, rlyehAlpha);
    sanityDrain();

    //sanity reset at shrine
    reset(grabbed, shrines);

    //sinking function and win
    if (win()) {
        drawDialogue(story.win);
    }
    //clock
    if (drawStarClock(rlyehAlpha) && gameOverTime === null && !win()) {
        gameOverTime = millis();
    }

    //sanity check 
    if (entity.sanity <= 0 && gameOverTime === null && !win()) {
        gameOverTime = millis();
    }

    //gameover darkness
    if (gameOverTime !== null) {
        drawDarkness();
    }

    //draws a black rectangle
    if (millis() - startTime < 1000) {
        push();
        noStroke();
        fill(0, map(millis() - startTime, 0, 1000, 255, 0));
        rect(0, 0, width, height);
        pop();
    }

}

//----------------------------------------------------------------------------------
/**
 * Entity Functions
*/
function drawEntity() {
    fill('black');
    noStroke();
    //shrinks with sanity
    entity.size = 10 + 30 * (entity.sanity / 400);
    circle(entity.x, entity.y, entity.size, entity.size);
}
//moves the entity with the keyboard
function keyEntity() {
    if (keyIsDown('d') || keyIsDown(RIGHT_ARROW)) {
        moveEntity(+5, 0);
    }
    if (keyIsDown('s') || keyIsDown(DOWN_ARROW)) {
        moveEntity(0, +5);
    }
    if (keyIsDown('a') || keyIsDown(LEFT_ARROW)) {
        moveEntity(-5, 0);
    }
    if (keyIsDown('w') || keyIsDown(UP_ARROW)) {
        moveEntity(0, -5);
    }
}
//move entity
function moveEntity(x, y) {
    entity.x += x;
    entity.y += y;

    entity.x = constrain(entity.x, entity.size / 2, width - entity.size / 2);
    entity.y = constrain(entity.y, entity.size / 2, height - entity.size / 2);

}

/*-----------------------------------------------------------------------------------
/*
 * Background functions 
*/
// Function for the pole grid
function grid(alpha) {
    //two horizontal and vertical lines
    stroke(128, 128, 128, alpha);
    strokeWeight(0.5);
    noFill();
    bentLine(0, height / 2, width, height / 2);//horizontal
    bentLine(width / 2, 0, width / 2, height);//vertical

    //diagonal lines
    bentLine(0, 0, width, height);
    bentLine(width, 0, 0, height);
    bentLine(width / 4, 0, width * 3 / 4, height);
    bentLine(width * 3 / 4, 0, width / 4, height);
    bentLine(0, height / 4, width, height * 3 / 4);
    bentLine(0, height * 3 / 4, width, height / 4);
    bentLine(width * 3 / 8, 0, width * 5 / 8, height);
    bentLine(width * 5 / 8, 0, width * 3 / 8, height);

    //circles
    for (let size = 400; size <= width + 200; size += 200) {
        bentCircle(size);
    }

}
//draws the field of stars in the background
function starsBg() {
    //same seed every frame so the stars don't move
    randomSeed(42);
    noStroke();
    fill(255, 255, 255);
    for (let i = 0; i < 400; i++) {
        circle(random(width), random(height), 2);
    }
    randomSeed(millis());
}
//function for R'lyeh and Cthulhu 
function rlyeh(alpha) {
    fill(0, 0, 0, alpha);
    stroke(255, 255, 255, alpha);
    circle(width / 2, height / 2, 200, 200);
    strokeWeight(1);
    circle(width / 2, height / 2, 170, 170);
    strokeWeight(2);
    circle(width / 2, height / 2, 130, 130);
    imageMode(CENTER);
    tint(255, alpha);
    image(cthulu, width / 2, height / 2 - 5, 120, 120);
    noTint();
}
//helper that bends a point of the map toward the entity 
function bend(x, y) {
    //distance between the point and the entity
    let dx = entity.x - x;
    let dy = entity.y - y;
    let d = dist(x, y, entity.x, entity.y);

    //too far from the entity, the point stays the same
    if (d > REACH || d === 0) {
        return {
            x: x,
            y: y
        };
    }
    let t = 1 - d / REACH;
    t = t * t * (3 - 2 * t);


    //the closer the point, the stronger the pull
    let pull = STRENGTH * t;
    pull = min(pull, d * 0.6);
    return {
        x: x + (dx / d) * pull,
        y: y + (dy / d) * pull
    };
}
//helper that bends the lines of the grid
function bentLine(x1, y1, x2, y2) {
    let steps = dist(x1, y1, x2, y2) / 5;
    beginShape();
    for (let i = 0; i <= steps; i++) {
        let t = i / steps;
        let p = bend(lerp(x1, x2, t), lerp(y1, y2, t));
        vertex(p.x, p.y);
    }
    endShape();
}
//helper that bends the circles of the grid
function bentCircle(size) {
    let r = size / 2;
    beginShape();
    for (let a = 0; a <= TWO_PI; a += TWO_PI / 120) {
        let p = bend(width / 2 + r * cos(a), height / 2 + r * sin(a));
        vertex(p.x, p.y);
    }
    endShape(CLOSE);
}

/*-----------------------------------------------------------------------------------
/*
* Shrine functions
*/
function drawShrine(alpha) {
    for (let s of shrines) {
        tint(255, alpha);
        image(shrine, s.x, s.y);
        noTint();
    }
}
//function that loops over the array to place each shrine one by one on random pos
function placeShrines() {

    let tries = 0;

    while (shrines.length < 6 && tries < 5000) {
        tries++;
        let s = {
            x: random(50, width - 50),
            y: random(50, height - 50),
        };

        //checkers
        //not next to R'lyeh
        if (dist(s.x, s.y, width / 2, height / 2) < 200) {
            continue;
        }

        //not too close to the entity
        if (dist(s.x, s.y, entity.x, entity.y) < 300) {
            continue;
        }

        //not too close to each other
        let tooClose = false;
        for (let other of shrines) {
            if (dist(s.x, s.y, other.x, other.y) < 400) {
                tooClose = true;
            }
        }
        if (tooClose) {
            continue;
        }

        shrines.push(s);
    }

}

//---------------------------------------------------------------------------------
/**
 * Sailors functions 
 */
//draws sailor 
function drawSailors(array, col = 'red') {
    for (let s of array) {
        s.angle += 0.05;
        let pulse = sin(s.angle);

        //middle circle
        noStroke();
        fill(col);
        circle(s.x, s.y, s.size);

        //ring
        noFill();
        stroke(col);
        strokeWeight(1);
        let ringSize = s.size + 10 + pulse * 6;
        circle(s.x, s.y, ringSize);
    }
}

//places the sailors on the map
function placeSailors() {
    while (sailors.length < 30) {
        let s = {
            x: random(50, width - 50),
            y: random(50, height - 50),
            size: random(8, 20),
            angle: random(TWO_PI),

        };
        s.sanityFactor = s.size / 160;

        //not inside rlyeh or the clock
        if (dist(s.x, s.y, width / 2, height / 2) < 220) {
            continue;
        }
        //not behind the sanity bar
        if (s.x < 150 && abs(s.y - height / 2) < 250) {
            continue;
        }
        
        //not too close to the entity
        if (dist(s.x, s.y, entity.x, entity.y) < 100) {
            continue;
        }

        sailors.push(s);
    }
}

//places the fake sailors on the map
function placeFakeSailors() {
    if (entity.sanity < 300 && fakeSailors.length < 10 && random() < 0.02) {
        fakeSailors.push({
            x: random(50, width - 50),
            y: random(50, height - 50),
            size: random(8, 20),
            angle: random(TWO_PI)
        });
    }
}

//--------------------------------------------------------------------------------
/*
 * Draws the star clock and moves it
 */
function drawStarClock(alpha) {
    let align = constrain((millis() - startTime) / DURATION, 0, 1);

    // stars alignment line
    push();
    noFill();
    strokeWeight(1);
    stroke(255, alpha * 60 / 255);
    bentLine(width / 2, height / 2 - 125, width / 2, height / 2 - 175);
    pop();

    for (let star of CLOCKSTARS) {
        let angle = lerp(star.turns * TWO_PI, 0, align);

        //the trail
        if (abs(angle) > 0.01) {
            push();
            noFill();
            stroke(255, 255, 255, alpha);
            strokeWeight(0.1);
            let start = -HALF_PI + min(angle, 0);
            let stop = -HALF_PI + max(angle, 0);
            arc(width / 2, height / 2, star.radius * 2, star.radius * 2, start, stop);
            pop();
        }

        push();
        translate(width / 2, height / 2); //makes the center to (0,0)
        rotate(angle); // turns the canvas 
        translate(0, -star.radius);
        rotate(-angle); //keeps star upright
        drawStar(0, 0, (star.radius * 0.25));//different size stars
        pop();
    }

    return align === 1; // when the stars align (aka GAME OVER )
}

//draws one star of the clock at x,y with size z
function drawStar(x, y, size) {
    image(star2, x, y, size, size);
}

//--------------------------------------------------------------------------
/*
 * Draws darkness and gameover screen and win text
 */

function drawDarkness() {
    //grows from the middle and reaches the corners in one second
    let t = (millis() - gameOverTime) / 1000;
    let radius = t * dist(0, 0, width / 2, height / 2);

    push();
    noStroke();
    fill('black');
    for (let x = 0; x < width; x += PIXEL) {
        for (let y = 0; y < height; y += PIXEL) {
            let d = dist(x + PIXEL / 2, y + PIXEL / 2, width / 2, height / 2);
            if (d < radius) {
                rect(x, y, PIXEL, PIXEL);
            }
        }
    }
    pop();

    if (t >= 1) {
        if (win()) {
            //ending
            drawWin();
        } else {
            //game over
            image(gameOver, width / 2, height / 3, gameOver.width / 2, gameOver.height / 2);

            //text below, one second after the image
            if (t >= 2) {
                push();
                textFont(pixelFont);
                textSize(24);
                textAlign(CENTER, TOP);
                fill('white');
                noStroke();
                if (entity.sanity <= 0) {
                    text(story.insane.join('\n'), width / 2, height / 3 + 140);
                } else {
                    text(story.timeOut.join('\n'), width / 2, height / 3 + 140);
                }
                pop();
            }
        }
    }
}
//ending screen after the win dialogue
function drawWin() {
    push();
    textFont(pixelFont);
    textAlign(CENTER, CENTER);
    fill('white');
    noStroke();
    textSize(64);
    text('UNTIL THE STARS ARE RIGHT AGAIN', width / 2, height / 3);
    textSize(24);
    text('That is not dead which can eternal lie,\nAnd with strange aeons even death may die.\n H.P. Lovecraft', width / 2, height / 2);
    pop();
}
//-----------------------------------------------------------------------------------
/*
 * Sanity bar functions and other functions on sanity
 */
function drawBar(sanity, alpha) {
    push();
    translate(width * 0.02, height / 2);
    rotate(-HALF_PI);
    tint(255, alpha);
    image(sanityBar, 0, 0, height / 2, width * 0.015);
    fill(255, 255, 255, alpha);
    noStroke();
    rect(-height / 4, -width / 130, sanity / 400 * height * 0.5, width * 0.015);
    pop();
}
//drains sanity faster the closer the entity is to R'lyeh
function sanityDrain() {
    let d = dist(entity.x, entity.y, width / 2, height / 2);
    let far = dist(0, 0, width / 2, height / 2);
    let drain = 1 - d / far;
    entity.sanity = max(entity.sanity - drain * 0.5, 0);
}

//-----------------------------------------------------------------------------------
/**
 * The grab functions that take the sailors 
 */

function grab(sailors) {
    for (let sailor of sailors) {
        let reach = dist(entity.x, entity.y, sailor.x, sailor.y);
        if (reach < 50 && grabbed.length <= 6 && !grabbed.includes(sailor)) {
            grabbed.push(sailor);
        }
    }
}
//move the grabbed sailor 
function moveGrabbed(grabbed, flex = 0.25) {
    for (let i = 1; i < grabbed.length; i++) {
        grabbed[i].x = lerp(grabbed[i].x, grabbed[i - 1].x, flex);
        grabbed[i].y = lerp(grabbed[i].y, grabbed[i - 1].y, flex);
        entity.sanity -= grabbed[i].sanityFactor;
        entity.sanity = max(entity.sanity, 0);
    }
}


//----------------------------------------------------------------------------------
/**
 * Memory resets
 */
function reset(grabbed, shrines) {
    for (let shrine of shrines) {
        let shrineDistance = dist(entity.x, entity.y, shrine.x, shrine.y);
        if (shrineDistance < 50 && keyIsDown(ENTER)) {
            for (let i = 1; i < grabbed.length; i++) {
                sailors.splice(sailors.indexOf(grabbed[i]), 1);
            }
            grabbed.length = 1;
            entity.sanity = 400;
        }
    }

}

//-----------------------------------------------------------------------------------
/**
 * Win condition and scene 
 */

//true while Enter is held at R'lyeh once every sailor has forgotten
function sink() {
    let close = dist(entity.x, entity.y, width / 2, height / 2);
    if ((sailors.length === 0) && (gameOverTime === null) && (close < 100) && keyIsDown(ENTER) && entity.sanity != 0) {
        return true;
    }
}

//true once R'lyeh has fully sunk
function win() {
    if (rlyehAlpha === 0) {
        return true;
    }
}

//----------------------------------------------------------------------------
/*
* Draws dialogue 
*/
function drawDialogue(lines) {
    push();
    //box
    fill('black');
    stroke('white');
    strokeWeight(2);
    rect(width * 0.1, height * 0.75, width * 0.8, height * 0.18);

    //ring
    image(ring, width * 0.1 + 30 + height * 0.07, height * 0.84, height * 0.14, height * 0.14);

    //text
    textFont(pixelFont);
    textSize(24);
    textAlign(LEFT, CENTER);
    fill('white');
    noStroke();
    text(lines[min(dialogueLine, lines.length - 1)], width * 0.1 + 60 + height * 0.14, height * 0.84);
    pop();
}
//next line 
function keyPressed() {
    if (win() && key === ENTER) {
        dialogueLine++;
        if (dialogueLine >= story.win.length && gameOverTime === null) gameOverTime = millis();
    }
    if (introTime === null && key === ENTER) {
        introTime = millis();
    }
    else if (startTime === null && key === ENTER) {
        dialogueLine++;
        if (dialogueLine >= story.intro.length) {
            startTime = millis();
            dialogueLine = 0;
        }
    }
}