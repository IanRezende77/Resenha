const canvas = document.getElementById("confettiCanvas");
const context = canvas.getContext("2d");

let width;
let height;
let pieces = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createPiece() {
  return {
    x: Math.random() * width,
    y: Math.random() * -height,
    size: Math.random() * 8 + 5,
    speed: Math.random() * 3 + 2,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.2,
    hue: Math.floor(Math.random() * 360)
  };
}

function setupPieces() {
  pieces = Array.from({ length: 120 }, createPiece);
}

function draw() {
  context.clearRect(0, 0, width, height);

  pieces.forEach((piece) => {
    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.rotation);

    context.fillStyle = `hsl(${piece.hue}, 90%, 60%)`;

    context.fillRect(
      -piece.size / 2,
      -piece.size / 2,
      piece.size,
      piece.size * 0.65
    );

    context.restore();

    piece.y += piece.speed;
    piece.rotation += piece.rotationSpeed;

    if (piece.y > height + 20) {
      Object.assign(piece, createPiece(), {
        y: -20
      });
    }
  });

  requestAnimationFrame(draw);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  setupPieces();
});

resizeCanvas();
setupPieces();
draw();