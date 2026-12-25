const canvas = document.querySelector("canvas")!;
const pen = canvas.getContext("2d")!;

console.log(canvas.width, canvas.height);

let redY = -500;
let blueY = -500;
let greenY = -500;
let yellowY = -500;
let purpleY = -500;
let speed = 2.75;

function gameLoop() {
  // Clear the previous frame
  pen.clearRect(0, 0, canvas.width, canvas.height);

  pen.fillStyle = "red";
  pen.fillRect(10, canvas.height - 700, 500, 700);

  pen.fillStyle = "blue";
  pen.fillRect(520, canvas.height - 700, 500, 700);

  pen.fillStyle = "green";
  pen.fillRect(1030, canvas.height - 700, 500, 700);

  pen.fillStyle = "purple";
  pen.fillRect(1540, canvas.height - 700, 500, 700);

  pen.fillStyle = "yellow";
  pen.fillRect(2050, canvas.height - 700, 500, 700);

  pen.fillStyle = "red";
  pen.fillRect(2560, canvas.height - 700, 500, 700);

  pen.fillStyle = "blue";
  pen.fillRect(3070, canvas.height - 700, 500, 700);

  pen.fillStyle = "green";
  pen.fillRect(3580, canvas.height - 700, 500, 700);

  pen.fillStyle = "purple";
  pen.fillRect(4090, canvas.height - 700, 500, 700);

  pen.fillStyle = "yellow";
  pen.fillRect(4600, canvas.height - 700, 500, 700);

  // Draw the block
  pen.fillStyle = "red";
  redY = redY + speed;
  if (redY >= canvas.height) {
    redY = 0;
  }
  pen.fillRect(10, redY, 500, 1250);

  pen.fillStyle = "blue";
  blueY = blueY > canvas.height ? 0 : blueY + speed * 2;
  pen.fillRect(520, blueY, 500, 1250);

  pen.fillStyle = "green";
  greenY = greenY >= canvas.height ? 0 : greenY + speed * 2.5;
  pen.fillRect(1030, greenY, 500, 1250);

   pen.fillStyle = "purple";
  purpleY = purpleY >= canvas.height ? 0 : purpleY + speed * 2.5;
  pen.fillRect(1540, purple, 500, 1250);

   pen.fillStyle = "yellow";
 yellowY = yellowY >= canvas.height ? 0 : yellowY + speed * 2.5;
  pen.fillRect(2050, yellowY, 500, 1250);

   pen.fillStyle = "red";
  redY = redY + speed;
  if (redY >= canvas.height) {
    redY = 0;
  }
  pen.fillRect(2560, redY, 500, 1250);

   pen.fillStyle = "blue";
  blueY = blueY > canvas.height ? 0 : blueY + speed * 2;
  pen.fillRect(3070, blueY, 500, 1250);

   pen.fillStyle = "green";
  greenY = greenY >= canvas.height ? 0 : greenY + speed * 2.5;
  pen.fillRect(3580, greenY, 500, 1250);

pen.fillStyle = "purple";
  purpleY = purpleY >= canvas.height ? 0 : purpleY + speed * 2.5;
  pen.fillRect(1540, purple, 500, 1250);



  // Keep the stationary outlines visible when moving blocks pass over them.
  pen.strokeStyle = "white";
  pen.lineWidth = 12;
  for (let x = 10; x < canvas.width; x += 510) {
    pen.strokeRect(x + 6, canvas.height - 694, 488, 688);
  }

  requestAnimationFrame(gameLoop);
}

// Start the game loop
requestAnimationFrame(gameLoop);

console.log(canvas.width, canvas.height);

function playSound(frequency: number) {
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();

  oscillator.type = "square";
  oscillator.frequency.value = frequency;

  oscillator.connect(volume);
  volume.connect(audio.destination);

  volume.gain.value = 0.2;
  volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.5);

  oscillator.start();
  oscillator.stop(audio.currentTime + 0.5);
}
const audio = new AudioContext();

const notes = [
  261.63, // C
  293.66, // D
  329.63, // E
  349.23, // F
  392.0, // G
  440.0, // A
  493.88, // B
  523.25, // C
  587.33, // D
  659.25, // E
];
canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();

  const x = (event.clientX - rect.left) * (canvas.width / rect.width);
  const y = (event.clientY - rect.top) * (canvas.height / rect.height);

  for (let i = 0; i < sounds.length; i++) {
    const blockX = 10 + i * 510;

    if (
      x >= blockX &&
      x <= blockX + 500 &&
      y >= canvas.height - 700 &&
      y <= canvas.height
    ) {
      sounds[i].currentTime = 0;
      sounds[i].play();
    }
  }
});
