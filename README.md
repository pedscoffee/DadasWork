# Dada's Work 🎮

A collection of small, no-install games for little kids. They run in any browser on a computer, tablet, or phone.

**Play now:** [pedscoffee.github.io/DadasWork](https://pedscoffee.github.io/DadasWork/)

My son always wants to 'help' with Dada's Work and type on the computer. I had the idea of making a more fun screen for him to type on and this game was born! He also is tracing letters at preschool so I had the idea to add that to a mobile version. He loves it! I hope your kids enjoy too!

## The games

| Game | What you do |
| --- | --- |
| ⌨️ **Magic Typing** (`index.html`) | Type the letter you see (keyboard) or trace it with a finger (touch). Every letter powers one of 17 animated backgrounds. Always starts by spelling "I LOVE YOU" ❤️ |
| 🌊 **Submarine** | Steer a submarine through 10 underwater mazes (plus endless random mazes) to find the treasure |
| 🏗️ **Job Site** (`job-site.html`) | Build a whole building one machine at a time: excavator digs the hole, dump truck fills it with gravel, cement mixer pours the floor, crane stacks the floors, finish crew adds windows, decorations and paint, then cut the ribbon! Finished buildings move into your town. Progress is saved |
| 🚜 **Excavator** | Drive into dirt to dig tunnels down to buried treasure, 10 levels plus endless dig mode. One tap or key press = one square |
| 🎄 **Christmas Tree** | Pick decorations and tap the tree to place them. Your tree is saved for next time |
| 🎁 **Christmas Presents** | Each wrapped present has a word on its gift tag (cat, dog, sled, bell…). Trace the little letters (green dot + arrows show where to start), hear the word read ("C, A, T. cat!"), and the present pops open to show a 🐱. Every surprise goes under the tree and lights a bulb; 20 fills the tree. Saved for next time |
| 🦃 **Dress the Turkey** | Count feathers up to 20. Give the turkey 17 feathers, count on from 8 to 15, or tap to count them and pick the number. A two-row "ten frame" shows 10 and some more |
| 🚀 **Rocket Builder** | Drag shapes (circle, square, triangle, star, heart, hexagon, trapezoid and more) into the matching outlines, then count down from 10 and blast off |
| 🚚 **Dump Truck** | Tap the digger to scoop rocks into the truck one at a time (counted out loud on a ten frame), back up to the hole (beep beep!), and dump. Fill the hole to build a house, castle, school… |
| 🛢️ **Cement Mixer** | Load the mixer and spin the drum 10 times, pour into the numbered sections ("pour in number 3!"), smooth it, and write your letter in the wet cement |
| 🏗️ **Crane** | Pick the next floor to follow the pattern on the plan, then tap to drop it as the crane swings. Floors are counted, then the roof goes on |
| 🎨 **Finish Crew** | Put the shaped windows in ("find the triangle!"), place the flag, cat and flowers with position words (on top, next to, under), then paint the floors |
| 🚂 **Letter Train** | Fill each train car with the right letter to spell a word, then the train chugs away. The first word is always LOVE ❤️ |
| 🥕 **Feed the Animals** | Drag each food to the animal who eats it (or just tap the animal). Wrong guesses get a polite "no thank you!" |
| 🛁 **Bubble Pop** | Five games in the tub: ABC (big letters), abc (little letters), A → a (big finds little), 1 → 100 (1 to 20, then 30, 40 … 100, remembers where you left off), and 🐱 cat (pick the bubble whose word matches the picture). The right bubbles glow if you need a hint |
| 🚗 **Car Wash Words** | Each wash arch sprays one letter sound onto the car, then the blower blends them: "sss… uh… nnn… sun!" Pick the picture you made and the car drives off with it |
| 🚂 **Rhyme Train** | The engine carries a picture (🐱 cat). Tap the car on the siding that rhymes and it hooks on ("cat… hat!"); the others boing off the bumper. A full train chugs away |
| 🛻 **Monster Truck Jumps** | Tap once for each part of the word (di… no… saur!) and the truck crushes a car on every jump. Then: how many jumps was that? |
| 🚛 **Garbage Truck Words** | Find the sight word on the trash cans ("the", "and", "see"…). The truck dumps every can you tap, but the right word gets gold sparkles. Ten words and it's off to the dump; new words get added each round |
| 🚒 **Fire Truck** | Race to the fire and spray it out |
| 🚗 **Drive & Collect** | Touch-driving game for the littlest players |
| 🏎️ **Racer** | Tap left or right to change lanes. Grab stars, hit ⚡ to zoom, bonk cones, pass three friendly cars. Always finishes 1st 🏆 |
| 🏙️ **Town Adventure** | Drive around a playmat town: school, work, home, library |
| 🎅 **Santa Delivery** | Fly over the snowy town and drop presents on every house |
| ❄️ **Snowball Throw** | Knock down all the snowmen |
| 🐕 **Fetch with Sully** | Tap where to throw and Sully (a curly white poodle-retriever) runs, leaps and brings it back. Little challenges: near/far tree, numbered flags, "which starts with B, like bark?" Every 10 fetches Sully gets a treat and the park changes |
| 🎣 **Fishing for 10** | Catch a fish, then catch the one that fills the bucket's ten frame: 7 and 3 make 10! Too many dots spill out in red. Five 10s finds the treasure |
| 🛻 **Number Line Jumps** | "3 + 2": guess where the truck will land, then tap to hop along the number line and find out. Take-away rounds hop backward |
| ♻️ **Sort It!** | Items ride the conveyor belt; tap the right bin. Rounds switch between trash/recycle/compost, colors, and shapes |

### Magic Typing backgrounds
Waves, Stars, Bubbles, Fire, Spiral, Pipes, Matrix, DVD, Fireworks, Worms, Ocean, Garden, Rockets, Music, Weather, Kaleidoscope, Swarm. Each one gets more lively the more your kid types.

## Design rules for these games
- **Big, forgiving controls.** Tap where you want to go; driving into something usually does the obvious thing.
- **No losing.** Celebrate, don't punish.
- **Works on touch and keyboard.** Test on a phone, an iPad, and a laptop.
- **One file per game.** Plain HTML, CSS, and JavaScript with no frameworks, build step, or downloads.

## Adding a game
1. Make `your-game.html` (copy an existing game for the menu markup).
2. Add one line to the list in **`games.js`**. Every game's menu updates automatically.
3. Include `<script src="games.js"></script>` before `</body>`.

## A thought for the AI crowd
My suggestion for the online community is to use making small games for kids as a new benchmark as the models continue to improve. It is fascinating how the different models will take things different directions with very similar instructions. Really understanding the ideas behind game mechanics and what would make something fun takes a lot of nuance on top of the programming. If they all ended up getting to where we could all make games on the fly for kids just by thinking about them, well, that would be a pretty cool world, wouldn't it?

## Contributions welcome
New games, new Magic Typing backgrounds, bug fixes, and accessibility improvements are all welcome. Open an issue or send a PR.

## License
MIT. Feel free to use, modify, and share!

---
Built with love for curious kids who want to help with "Dada's Work" 💖


## 🎙️ Dad's voice

The games talk with the best voice on the device (pick one on **Game Voice** in the menu). They can also play **recorded clips** instead:

1. Read the script in `voice/SCRIPT.md` into Voice Memos (clap + "Page N" before each page, ~1 second pause between lines).
2. `python3 tools/split-recording.py recording.m4a` cuts it into `voice/clips/<id>.mp3`, updates `voice/clips.js`, and writes `voice/review.html` to listen through.
3. The games glue clips together ("Find the word" + "cat"). If any piece of a sentence isn't recorded, that sentence uses the device voice.

When games or word lists change: `node tools/extract-vocab.js && node tools/build-voice-script.js && node tools/script-to-markdown.js`, then `node tools/voice-coverage.js` to check every sentence can be built from the script.
