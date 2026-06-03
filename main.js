let bgImg;
let player;
let diamante;
let door;
let laserGroup;
let playerFrontImg;
let playerBackImg;
let playerLeftImg;
let playerRightImg;
let doorImg;
let doorOpenAnim;
let laserImg;
let diamondImg;
let laser1;
let laser2;

function preload(){
bgImg=loadImage("fundo.png");
playerFrontImg=loadImage("pixil-front-0.png");
playerBackImg=loadImage("pixil-back-1.png");
playerLeftImg=loadImage("pixil-lefth-2.png");
playerRightImg=loadImage("pixil-right-3.png");
doorImg=loadImage("pixil-door-1 (1).png");
doorOpenAnim=loadAnimation("pixil-door-1 (1).png","pixil-door-2 (3).png", "pixil-door-3 (4).png", "pixil-door-4 (2).png");
laserImg=loadImage("pixilart-drawing (2).png");
diamondImg=loadImage("diamante-pixilart.png");
}

function setup(){
    createCanvas(400,400);

    player=createSprite(50,350,20,40);
    player.addImage("front", playerFrontImg);
    player.addImage("back", playerBackImg);
    player.addImage("left", playerLeftImg);
    player.addImage("right", playerRightImg);

    diamante=createSprite(350,50,25,25);
    diamante.addImage("diamond", diamondImg);

    laser1=createSprite(25,300,30,10);
    laser1.addImage("laser", laserImg);
    laser2=createSprite(425,100,30,10);
    laser2.addImage("laser", laserImg);

    door=createSprite(324,324,20,20);
    door.addImage("door", doorImg);
    door.addAnimation("open", doorOpenAnim);



    
}

function draw(){
    background(0);
    imageMode(CENTER);
    image(bgImg,width/2,height/2,bgImg.width,bgImg.height);

    if (keyDown("w")){
        player.y-=5;
    }
    if (keyDown("s")){
        player.y+=5;
    }
    if (keyDown("d")){
        player.x+=5;
    }
    if (keyDown("a")){
        player.x-=5;
    }
    
    drawSprites();
}