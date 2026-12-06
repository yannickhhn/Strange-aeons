## Week 1: 18<sup>th</sup> to 24<sup>th</sup> November 2026
I started this project while I was kind of in the mood for some cosmic horror. My first idea was an entity with no memory that protects people from Cthulhu's call. It's a bodiless entity that saves sailors and keeps the priest locked in its tomb.

After reading the whole book for the first time, I changed the sailors into cultists, because in the story they're the ones actually worshipping him. So saving them didn't really make sense anymore, and now the game makes them forget instead. A few smaller things changed kind of the same way.

For a while I was an Old One buried under the earth, but I dropped that today. Now the player is an unknown entity that buried Cthulhu the first time and forgot how. I think I like this better because the memory theme kind of carries the whole game.

Playing Dawnfolk gave me the idea of nothingness and monoliths, and that's where the ending came from. There's a monolith covered in tally marks from every loop you already lost, and when you finally win, you carve the last one yourself.

The idea had gotten pretty ambitious, so I removed the islands. The map is now a polar grid with R'lyeh at the pole. You lead sailors to memory shrines, and R'lyeh only works once everyone has forgotten. I also sketched the map. I still don't really know how to tell the story in the game, or what I look like as the player.

![Map sketch: polar grid with R'lyeh at the pole, memory shrines and sailors](journal-images/map-polar-grid.jpg)

![Earlier map sketch with islands](journal-images/map-islands.jpg)

After about 2 weeks of sketching and just coming up with the idea and reading the materials that I thought were necessary for starting this project, I felt like I was kind of falling behind, where people already started doing their prototypes and their final projects, but I was just really fixated on how realistic my game is and how achievable it is, or even how good the idea was. So the past few days I started coding, and even though I'm not really fixated on the end idea yet, I think that coding really helps me be familiar with the scope that I'm working with. So I think it's a really good decision for me to start coding right now, so that I know at what speed I'm actually working through this, and which aspects I think are more meaningful in building the project as well as playing it.

I started coding the background. It's not something that has to do with the changes that I'm super conflicted with right now, so I think it's a good start. I did a canvas the size of the window, with a black background and a starry background as well. It's supposed to be an ocean, but I think it would help me locate my entity at that time. And then in the process of brainstorming, I also did some pixel art just to be productive enough and not leave some stuff last minute. So I did Cthulhu, which I put in the middle within R'lyeh, and a grid that kind of looks like a pole. And then that was it until a few days ago.

But today I wanted to play around a little bit with loops and `bentLine()` and some functions that we haven't seen in class, such as `beginShape()` and `vertex()`, which I think was really fun, because right now, instead of having a static grid, I have a grid that warps around the entity. So I don't have to express the entity as something concrete, but more just something you can't see but has an effect on the surroundings of the game. I think it was the most fun of this process so far.

I think that it's also a very not so explicit process, because how I did it is that I "took" a line, but the line is drawn dot by dot. So instead of having, oh, this is the start point and this is the end point, I have a function that's called `bentLine()`, where it draws a line with its length divided by 5. So say I have 800, it's divided into 160 steps, so 161 points. And every frame, each dot is drawn at its original position. However, to have the warping effect, I have a condition that verifies the distance between the entity and each dot, and it changes the dot's position closer to the entity depending on that distance. So after the line is drawn and the dots' positions are put, it looks like the line is smoothly bent towards the entity whenever it passes by, and every frame when the entity moves, the line gets redrawn and the positions get checked. And if it's not within the reach anymore, then the dots are just drawn in their normal positions.

I think this is one of my most creative decisions in the code so far, outside of the story and the game design and everything. And I'm really proud of it. I really thought about it for a long time. And I also really like how I came around to the idea of making the entity kind of invisible, because that's one thing I was really struggling with on the artistic side: who is the entity, how am I going to draw it, and what does it represent? And no, it doesn't represent anything, and that was kind of my original plan to begin with, so I'm really proud of it.

![First grid with only the straight lines](journal-images/grid-lines.png)

![Full polar grid with the stars, R'lyeh and Cthulhu](journal-images/grid-stars-rlyeh.png)

![Close-up of the grid lines bending around the entity](journal-images/grid-bend-closeup.png)

![The grid warping around the entity in the top left](journal-images/grid-bend-entity.png)


## Week 2: 25<sup>th</sup> November to 1<sup>st</sup> December 2026
Today I'm going to work on the shrines. I am thinking of making them appear randomly in different places every game, according to certain rules. I wanted it so that the game is always playable even after you've finished a round, and so you can play it over and over and over again. That's just a way for me to apply game design strategies to this.


I was also thinking of doing a story narrative before the entire screen loads, so that the players have a little bit of context, and also so it's not just a raw game that begins and you don't know what you're doing.

A quick reality check with coding just made me realize how complicated it is to make the process of randomizing shrine position because i wanted every shrine to be on the intersections of grids (perfectionist much?). I tried to see if its easier to just randomize their position while taking that requirement off. I could just use random() over a fixed array of shrines to place them randomly, and then a few constrains to keep them far away from each other or away from the middle / for the starting point of the entity. So far, it looks like this: 

![Shrines](journal-images/shrines-random.png)

Next, I was placing oscillating point for sailors to save. The initial idea was to spread them across the board, and once the entity touches them (say dist()), they follow the entity like a kite. I'm debating on whether i should add limits of entities you can grab, whether by code and physical limit (ughh so dull) or by sanity limit (the more entity i have the faster my sanity decreases >:D ) These are all ideas until I dip myself in the code so ugh I hope they're not too ambitious. 

First, I am going to set up sailor objects. I was thinking of drawing them but honestly they can just be oscillating circles. like a filled circle and a ring around them that changes in size. Also, I am thinking about the time complexity of this thing if I have a fixed array of 40 sailors across a large monitor screen that i have to loop through. A dynamically resized number of sailors??? TBD. Enlightnment: the more a sailor stays active, the more chance it has to create more sailors around it. Kind of like the Don't Look Up Game. So turns out, the brainstorming said the sailor reduces my sanity, and when sanity is low, part of the hallucination is to see more dots than there are (spoiler alert). Maybe I implement hallucinations in a different array so that it shows up but doesnt act as actual sailor. this way, my code doesnt have to check and recheck everytime my entity interacts with them. So far, I have added the entities and this is how it looks like : 


![Sailor points](journal-images/sailors-red.png)

Next, I will be thinking of the realisation of the clock. Initially, it was (all this with artistic ambitions) meant to be stars orbiting rlyeh and aligning when its time. First of all its kinda hard to set a trajectory on a circle, but also I have to keep rotating the stars each seconds. I will see if that is possible (circle math function) but in the meantime I will explore other less analog options.

I have thought about the rotating clock. I've explored some ways in which I can do it, and I realized that a pixel timer would be really dull. Like, I really like to go on the artistic side, so I decided to go on the rotating clock. However, it's not rotating, it's more like it just starts and moves along the grid I already have in place. And then a differently colored grid. I hope that this is something realizable, honestly. I don't know, I feel like it's a little bit ambitious, but at least it's something I can build so far. 

Honestly after trying few things, it didn't turn out to be as bad. A log of gemoetry and translation, and lerp, and it was set to be done. It wasnt that hard to set the trailing of the stars "invisible", i just had to play along the arc and the positions of each stars. Next I will implement DrawStar with the actual star and not just the placeholders. I also imported the new Assets. YAY!

The clock now looks like this: 

![Star clock](journal-images/star-clock.png)

I dont like the idea of having my sailors within that star clock. It looked very disorganized. I changed the sailors a bit by adding another dist check. For now I deciding to either go ahead with the finishing screen or the core mechanics oof the game. The simpler the easier maybe.

I decided to go ahead with the finishing screen first. once the stars align, I was thinking darkness would spread from rlyeh and a "Game over" screen would show up, and some messages. The smaller text is pixelify, to which the license is attached under fonts. For the background, I figured a nice animation would be cooler than a raw screen switch. therefore i implemented drawDarkness(). I had to strech a bit for the font. I havent really explored font import in any of my past prototypes so it's a learning process to google back and forth to see what was the right way to import and use Fonts in p5js. 

The gameover screen now looks like this !

![Game over screen](journal-images/game-over-screen.png) 

Next I will be going through the game logic itself : carrying the sailors, sanity check, win conditions etc. 

First, I would like to start with a sanity bar. It will be a simple bar with a crusty red background, and there will be a global variable that holds it every time. 



## Week 3: 2<sup>nd</sup> to 8<sup>th</sup> December 2026

![Image](journal-images/sailors-grabbed.png)

So I kinda left that one for later and decided to go ahead with the grab for todays demo. turns out it was just two functions. I remember when I did one of my prototype (I think the kite one), it took me so long. This just demonstrates how much I have learned in this class and how much progress we've made so far that some codes now feels easier than it was when we first encountered it. 
 
Next, I made the sanity bar and the sailors that drain it. The bar is the crusty red image I made, with a white rectangle on top that is as wide as my sanity, so it starts at 400 and gets shorter. I moved sanity into the entity object (entity.sanity) instead of a loose global variable, since it's kind of the entity's mind that's getting eaten. The bar took me longer than it should have. I had rectMode(CENTER) so it lined up with the image (which is also centered), but then it shrank from both sides. So I took that out and moved the rectangle half the width to the left and half the height up, and now it only goes down from the right like a real health bar.

For the sailors, I went with the sanity limit idea instead of a hard limit (well there is still a max of 6 in the trail but that's more so it doesn't get messy). Every sailor has its own sanityfactor, which is its size divided by 160. The intention is that the biggest sailors are just the strongest cultists, so carrying them weighs more on you. It drains every frame for every sailor you're holding, so the more you carry and the longer you carry them, the faster you lose it. So the player has to choose: grab a few and run to a shrine, or get greedy and risk going mad on the way. When sanity hits 0 it's game over, same darkness as when the stars align. (I learned that checking == 0 doesn't work with decimals because it just skips over 0, so it's <= 0 now.)

Then the shrines. When you're close to a shrine and press Enter, the sailors you're carrying forget the call. They get deleted from the sailors array, the trail gets cleared, and your sanity goes back to full. I had a few bugs on the way, like using pop() which deleted a random sailor at the end of the array instead of the one I grabbed, and the sailors getting grabbed again right after because they were still right behind me. Deleting them with splice() fixed both.
 
![Full map](journal-images/map-overview.png)

I've had the presentation last wednesday and I've seen so many amazing presentations that might have influenced my ideas for the rest of this project. First, I completely forgot that we did a data challenge in class (maybe because we haven't had prototypes on it). I want to create a small "visual-novel" type of introduction at the start before the game begins to give a bit of context to players. The input is fixed and a JSON file will be used. I was also thinking of making a small dialogue box everytime the memory shrine is visited. 

Feedback: a friend told me it would be much more trickier and purposeful to make the memory shrines one time use, so that the player can't use the same ones that are the most convenients. I think I'd take that in and implement the logic that shrines would disappear after beign visited.
After careful plays and consideration, I realized that i can purify at the shrines without having my trail full. This means if the shrine disappear to early, i won't be able to purify everyone. shrines stays as they are. 

In the meantime, I worked on the sink() function that allows me to sink rlyeh and trigger the win condition. for now they are boolean, as I was focusing more on the visuals than the game logic for today. Next sunday I will probably move the sanity bar to the left, vertically, implement the intro dialogues, implement hallucination effects, and fix some logics here and there. I am done for today though. sorry for the dull journal entry i always forget to submit screenshots. nothing has changed much visually just to reassure you.


I've implemented almost everything of this game today. The dialogues, the hallucinations, and the game over entries. I think I'm pretty proud of what I have achieved so far. 
It took very long, but to reflect a bit on the way, I think I have achieved mostly what my initial intentions were. Obviously I've had to cut back here and there (inclucing the limitations of the shrine input) or the island shapes. 
I am hoping that this game is an enjoyable experience for whoever played it, and I am extremely proud to make this as my first ever playable game. 
Actually super grateful for everything I have learned so far, I can't wait to build other things using p5js. 

Here are some of the screens :

![R'lyeh sinking](journal-images/rlyeh-sinking.png)

![After the win](journal-images/rlyeh-sunk.png)

![Final gameplay screen](journal-images/gameplay.png)

![Intro dialogue](journal-images/intro-dialogue.png)

![Win dialogue](journal-images/win-dialogue.png)
