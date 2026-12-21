const canvas = document.querySelector("canvas")!;
const pen = canvas.getContext("2d")!;

console.log(canvas.width, canvas.height);

let redY = -500;
let blueY = -500;
let greenY = -500;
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
