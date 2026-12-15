# Final Project: DANCE DANCE REVOLUTION: TADC Edition

## Contributors
- Daphne Quinom (quinomlopezd@emmanuel.edu)

# project description
**DANCE DANCE REVOLUTION: TADC Edition** is a rhythm game inspired by the **DDR** itself and the **The Amazing Digital Circus** (*TADC*). Players press the matching arrow keys on the keyboard as the colorful arrows move to the target zone at the top of the screen while music plays in the background. Depending on how accurate the players are on timing, players earn points and feedback ("PERFECT", "GOOD", "OK", or "MISS") and builds up their score before the arrows disappears (game finishes).

## How to Play
- Click **Start** button on the title screen to play the music and to begin the game.
- As you watch the arrow rise up from the bottom of the screen towards the 4 target arrows at the top of the screen.
- Press the matching arrow keys **Left, Down, Up, and Right** on your keyboard as each moving arrow overlaps its target at the top.
- Hit the notes accurately to increase your score and **AVOID MISSES** if you can.
- To earn your points, you will need to hit "PERFECT, "GOOD", or "OK". If the arrows pass the top of the screen you will see on your screen "MISS".
- Once the music pattern ends, you will be able to see your **Final Score** on the Game Over screen and click **Start** to play again.

## Development process
Basically I had this meme trending on my "for you page" on TikTok, it was from *The Amazing Digital Circus* and a character named Ragatha in the video and was dancing to a song called Rakata. It was so stuck to my brain that the theme *carnival* made me think of the meme. Someone that I Know gave me the idea of doing a game inspired by DDR. I told them they were a genius. For the actual project, this was a long process. One of my biggest earlt struggles was positioning ans scaling all the images on the canvas so everything looked right without any overlapping. Having the hit detection. I had to measure the distance between the moving arrows and the arrows that were already displayed on the top of the screen. Then carefully make the arrows show up in different timing with the points and feedback.
Structuring the gameplay also took plenty of trial and error. Instead of spawning arrows all at once, I created incoming arrow as an individual object, stored them in an array, and looped through that array to move each arrow up. Using a timer counter inside the draw loop to space out the arrows with a spce difference being 40 allows the arrows to not overlap. 
But besides that, I truly enjoyed putting everything together after I got all the images and the basic arrows working.
## Code Highlights

### Daphne Quinom
``` js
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
```
I'm very proud of this code. This is where we get the game working. This for loop gets the core movement, spacing the images of the arrows, detecting when the player misses. The gameArrows array stores the arrows that come up in the screen with the music pattern build in. I made sure it can move up smoothly at the speed i thought it was best for the game. The splice() helped by automatically removing the arrows that player missed or hit and removes it in the music pattern array I built.

## Credits
- **01 Rakata.mp3**
  - Name: Rakata by Wisin & Yandel 
  - Link: https://spotmate.online/en1\$0
  - Link:https://open.spotify.com/track/1kQqiC1rS1FiuVpeBKN0QN?si=ddd413efec844069$0
  - License: Used fro educational purpose.
- **pomni Approves With Her Left Thumb Up**
  - Name: Pomni Approves With Her Left Thumb Up by BenjiRivera1991
  - link: https://www.deviantart.com/benjirivera1991/art/Pomni-Approves-With-Her-Left-Thumb-Up-1171371074$0
  - License: no license listed, only used for educational purpose; *The Amazing Digital* character by Glitch Productions

- **Pomni (Dec 10, 2023)**
  - Name: Pomni by Pokearceus
  - link: https://www.deviantart.com/pokearceus/art/Pomni-1000931365$0
  - License: no license listed, only used for educational purpose; *The Amazing Digital* character by Glitch Productions

- **Pomni (Jan 2, 2024)**
  - Name: Pomni by Pokearceus
  - link: https://www.deviantart.com/pokearceus/art/Pomni-1007452361$0
  - License: no license listed, only used for educational purpose; *The Amazing Digital* character by Glitch Productions

- **Pomni-I'm Ready For Action!**
  - Name: Pomni-Im Ready For Action! by BenjiRivera1991
  - link: https://www.deviantart.com/benjirivera1991/art/Pomni-I-m-Ready-For-Action-990043119$0
  - License: no license listed, only used for educational purpose; *The Amazing Digital* character by Glitch Productions

- **.: DDR Arrow:.**
  - Name: .: DDR Arrow:. by inkjuse
  - link: https://www.deviantart.com/inkjuse/art/3ADDR-Arrow-3A--111309080$0
  - License: no license listed, recolred in Canva for educational purposes.




