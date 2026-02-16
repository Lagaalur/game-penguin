const config = {
    type: Phaser.AUTO,
    //width: 1200,
    //height: 600,
    //backgroundColor: '#87CEEB',

   

scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 800,
        height: 400
    },

    backgroundColor: '#87CEEB',



   physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 900 },
            debug: false
			//debug: true
			
        }
    },

    scene: {
        preload,
        create,
        update
    }
};

const game = new Phaser.Game(config);

let player;
let ground;
let obstacles;
let cursors;
let keyR;
let keyN;
let score = 0;
let scoreText;
let gameOver = false;
let gameStarted = false;
let startText;
let titleText;
let shadow;
let shadow2;
let obs;

// ================= PRELOAD =================


function preload() {

    // 🔥 PASTIKAN FILE ADA
    // project folder:
    // index.html
    // game.js
    // assets/player.png
	
	
	
	this.load.image('view', 'assets/view.png')

    this.load.spritesheet('player', 'assets/player.png', {
        frameWidth: 80,
        frameHeight: 80
    });
	
	
	
	
	this.load.spritesheet('obstacle', 'assets/obstacle.png', {
    frameWidth: 80,
    frameHeight: 80
    });

	
	
	
	
	
	
	
	
	

}

// ================= CREATE =================


function create() {
	
	
	//let bg = this.add.image(700, 300, 'view');.setOrigin(0, 0);
	let bg = this.add.image(0, 0, 'view').setOrigin(0, 0);
	
	bg.setDisplaySize(
        this.scale.width,
        this.scale.height
    );
       

    score = 0;
    gameOver = false;
    gameStarted = false;
	
	
	
   // this.scale.width * 0.1,   // 10% dari kiri
   // this.scale.height * 0.7,  // 70% dari atas (dekat ground)
   
	
	
	
	
	
	
	

    titleText = this.add.text(this.scale.width * 0.5, this.scale.height * 0.15, "BUT WHY?", {
        //fontSize: "80px",
        fill: "#66CCFF",
        //fontStyle: "bold"
		
		fontFamily: "Arial",
        fontSize: "50px",
        //fill: "#AEEFFF",
        fontStyle: "bold",
        stroke: "#003344",
        strokeThickness: 6,

    shadow: {
        offsetX: 2,
        offsetY: 2,
        color: "#000000",
        blur: 4,
        fill: true
	
		    }
		
		
    }).setOrigin(0.5);

    startText = this.add.text(this.scale.width * 0.5, this.scale.height * 0.25, "Press N to Start", {
        fontSize: "15px",
        //fill: "#00ffcc"
		//fill: "#66CCFF",
        //fontStyle: "bold"
		
		fontFamily: "Arial",
        fill: "#AEEFFF",
        fontStyle: "bold",
        stroke: "#003344",
        strokeThickness: 6,

    shadow: {
        offsetX: 2,
        offsetY: 2,
        color: "#000000",
        blur: 4,
        fill: true
	
		    }
			
    }).setOrigin(0.5);

    // ===== GROUND =====
	
   // ground = this.physics.add.staticGroup();

    ////let floor = this.add.rectangle(400, 490, 1800, 40, 0x654321);
   // this.physics.add.existing(floor, true);
   //// ground.add(floor);
	//floor.setVisible(false);




ground = this.physics.add.staticGroup();

let floor = this.add.rectangle(
    this.scale.width / 2,          // Tengah horizontal
    this.scale.height - 100,        // Agak bawah (20 px dari bawah)
    this.scale.width,              // Full lebar layar
    40,                            // Tebal ground
    0x654321
);

this.physics.add.existing(floor, true);
ground.add(floor);

floor.setVisible(false);











    // ===== PLAYER =====
	
     //player = this.physics.add.sprite(100, 200, 'player');
	 //player = this.physics.add.sprite(this.scale.height - 300, this.scale.width - 100, 'player');
	player = this.physics.add.sprite(
    this.scale.width * 0.1,   // 10% dari kiri
    this.scale.height * 0.2,  // 70% dari atas (dekat ground)
    'player'
);


	
	
	
    player.setScale(1);
	
	player.setSize(40,60);
	player.setOffset(20,20);
	
    player.setCollideWorldBounds(true);

    this.physics.add.collider(player, ground);
	
	 shadow = this.add.ellipse(player.x, ground.y +100 , 50,5, 0x000000, 0.3);

	

    // ===== ANIMATION =====
	
	
	
    this.anims.create({
        key: 'run',
        frames: this.anims.generateFrameNumbers('player', {
            start: 26,
            end: 29
        }),
        frameRate: 10,
        repeat: -1
    });





this.anims.create({
    key: 'obstacleMove',
    frames: this.anims.generateFrameNumbers('obstacle', {
        start: 26,
        end: 29
    }),
    frameRate: 10,
    repeat: -1
});


this.anims.create({
    key: 'die',
    frames: this.anims.generateFrameNumbers('player', {
        start: 18,
        end: 18
    }),
    frameRate: 10,
    repeat: -1
});










    // ===== OBSTACLES =====//musuhh/rintangan
	
	//sample
	
   // obstacles = this.physics.add.sprite(500, 200, 'obstacle');//inii penting
   // obstacles.setScale(2);
    //obstacles.setCollideWorldBounds(true);

    //this.physics.add.collider(obstacles, ground);
	
	//
	
	
   obstacles = this.physics.add.group();
   //shadow2 = this.add.ellipse(obstacles.x, ground.y +30 , 50,5, 0x000000, 0.3);
	shadow2 = this.add.ellipse(obstacles, ground.y +30 , 50,5, 0x000000, 0.3); 
    this.physics.add.collider(player, obstacles, () => {
        gameOver = true;
        this.physics.pause();
		
        scoreText.setText("He died - Score: " + score + " (Press R)");
    });




    // ===== SCORE =====
	
	
	
	
    scoreText = this.add.text(this.scale.width * 0.01, this.scale.height * 0.005, "Score: 0", {
        fontSize: "20px",
        //fontSize: "22px",
        //fill: "#00ffcc"
		//fill: "#66CCFF",
        //fontStyle: "bold"
		
		fontFamily: "Arial",
        fill: "#AEEFFF",
        fontStyle: "bold",
        stroke: "#003344",
        strokeThickness: 6,

    shadow: {
        offsetX: 2,
        offsetY: 2,
        color: "#000000",
        blur: 4,
        fill: true }
    });

    this.time.addEvent({
        delay: 1000,
        callback: () => {
            if (!gameOver && gameStarted) {
                score++;
                scoreText.setText("Score: " + score);
            }
        },
        loop: true
    });

    // ===== KEYBOARD =====
	
	
    cursors = this.input.keyboard.createCursorKeys();
    keyR = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
    keyN = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.N);
}

// ================= SPAWN OBSTACLE =================


function spawnObstacle() {

    if (gameOver) return;

    
	//let obs = this.physics.add.sprite(850, 300, 'obstacle'); //sebelumnya ini jauh dari layar
	obs = this.physics.add.sprite(this.scale.width * 0.95, this.scale.height * 0.6, 'obstacle');
     
    shadow2 = this.add.ellipse(obs.x, obs.y +30 , 34,5, 0x000000, 0.3);
	
	obs.shadow2=shadow2;

    obs.setScale(0.5);
	obs.setSize(40,55);
	obs.setOffset(15,15);
	
	this.physics.add.collider(obs, ground);//ini sebelumnya tidak ada , obstacle jatuh menembus  ground

    
    obs.body.setAllowGravity(true);
	

    obs.anims.play('obstacleMove', true);

    obstacles.add(obs);
	
	//obs.setVelocityX(-300);   sebelumnya ini , ini salah obstacle tidak bergerak 
	//obs.body.setVelocityX(-300);  ini juga salah
	obstacles.setVelocityX(-300); // ini benar
	
	
}


// ================= UPDATE =================


function update() {
 
 
        
        shadow.x=player.x;
		shadow.y=this.scale.height - 120;
		//obs.shadow2.x=obs.x;
		//obs.shadow2.y=obs.y +20 ;
		
		
		
		
		
		obstacles.children.iterate(function(ob){
        if(ob && ob.shadow2){
            ob.shadow2.x = ob.x;
            ob.shadow2.y = ob.y + 20;
        }
    });
		
		
		
		
		
		
		
		
		
		
		
		
		
		
 
    if (!gameStarted) {
        if (Phaser.Input.Keyboard.JustDown(keyN)) {

            gameStarted = true;
            titleText.setVisible(false);
            startText.setVisible(false);
			
 

            this.time.addEvent({
                delay: 1500,
                callback: spawnObstacle,
                callbackScope: this,
                loop: true
            });
        }
        return;
    }

    if (gameOver) {
		
		
		player.anims.play('run', false);
		player.anims.play('die', true);
		shadow.y=player.y+300;
		delay: 1500;
        if (Phaser.Input.Keyboard.JustDown(keyR)) {
            
			

			this.scene.restart();
			
			
			
			
			
        }
        return;
    }

    player.setVelocityX(0);

    if (cursors.left.isDown) {
        player.setVelocityX(-200);
        player.anims.play('run', true);
        player.flipX = false;
    }
    else if (cursors.right.isDown) {
        player.setVelocityX(200);
        player.anims.play('run', true);
        player.flipX = true;
    }
    else {
        player.anims.play('run', false);
    }

    if (cursors.space.isDown && player.body.blocked.down) {
        player.setVelocityY(-500);
    }
}
