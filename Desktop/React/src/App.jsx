import React, { useEffect, useRef, useState } from "react";

export default function App() {
  const canvasRef = useRef(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const keys = useRef({});
  const requestRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = 500;

    let gravity = 0.6;

    let bike = {
      x: canvas.width / 2 - 25,
      y: 380,
      width: 50,
      height: 60,
      dy: 0,
      onGround: true,
    };

    let traffic = [];

    function spawnCar() {
      traffic.push({
        x: Math.random() * (canvas.width - 60),
        y: -80,
        width: 60,
        height: 80,
        speed: 4 + Math.random() * 2,
      });
    }

    setInterval(spawnCar, 1500);

    function drawBike() {
      ctx.fillStyle = "black";

      // wheels
      ctx.beginPath();
      ctx.arc(bike.x + 10, bike.y + 50, 10, 0, Math.PI * 2);
      ctx.arc(bike.x + 40, bike.y + 50, 10, 0, Math.PI * 2);
      ctx.fill();

      // body
      ctx.fillStyle = "red";
      ctx.fillRect(bike.x + 5, bike.y + 20, 40, 10);

      ctx.fillStyle = "white";
      ctx.fillRect(bike.x + 20, bike.y, 10, 20);
    }

    function drawTraffic() {
      ctx.fillStyle = "blue";
      traffic.forEach((car) => {
        ctx.fillRect(car.x, car.y, car.width, car.height);
      });
    }

    function update() {
      if (gameOver) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Move bike
      if (keys.current["ArrowLeft"] && bike.x > 0) {
        bike.x -= 6;
      }
      if (keys.current["ArrowRight"] && bike.x < canvas.width - bike.width) {
        bike.x += 6;
      }

      // Jump
      bike.y += bike.dy;
      bike.dy += gravity;

      if (bike.y >= 380) {
        bike.y = 380;
        bike.dy = 0;
        bike.onGround = true;
      }

      // Traffic update
      traffic.forEach((car) => {
        car.y += car.speed;

        // Collision detection
        if (
          bike.x < car.x + car.width &&
          bike.x + bike.width > car.x &&
          bike.y < car.y + car.height &&
          bike.y + bike.height > car.y
        ) {
          setGameOver(true);
        }
      });

      traffic = traffic.filter((car) => car.y < canvas.height);

      drawBike();
      drawTraffic();

      setScore((prev) => prev + 1);

      requestRef.current = requestAnimationFrame(update);
    }

    update();

    const keyDown = (e) => {
      keys.current[e.key] = true;

      if (e.key === " " && bike.onGround) {
        bike.dy = -14;
        bike.onGround = false;
      }
    };

    const keyUp = (e) => {
      keys.current[e.key] = false;
    };

    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
    };
  }, [gameOver]);

  const restart = () => {
    window.location.reload();
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Endless Game</h1>

      <canvas
        ref={canvasRef}
        className="border-4 border-green-500 rounded-xl shadow-2xl"
      />

      <div className="mt-4 text-xl">Score: {score}</div>

      <div className="mt-4 text-sm text-gray-400">
        Controls: ← → Move | Space = Jump
      </div>

      {gameOver && (
        <div className="mt-6 text-center">
          <h2 className="text-3xl text-red-500 mb-4">Game Over</h2>
          <button
            onClick={restart}
            className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600"
          >
            Restart
          </button>
        </div>
      )}
    </div>
  );
}