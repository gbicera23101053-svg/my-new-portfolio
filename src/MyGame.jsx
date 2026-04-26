import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyGame = () => {
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(localStorage.getItem("snakeHighScore") || 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const box = 20;
    let currentScore = 0;
    let snake = [{ x: 10 * box, y: 10 * box }];
    let food = {
      x: Math.floor(Math.random() * 19 + 1) * box,
      y: Math.floor(Math.random() * 19 + 1) * box
    };
    let d;

    const direction = (event) => {
      if (event.keyCode === 37 && d !== "RIGHT") d = "LEFT";
      else if (event.keyCode === 38 && d !== "DOWN") d = "UP";
      else if (event.keyCode === 39 && d !== "LEFT") d = "RIGHT";
      else if (event.keyCode === 40 && d !== "UP") d = "DOWN";
    };

    document.addEventListener("keydown", direction);

    const collision = (head, array) => {
      for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) return true;
      }
      return false;
    };

    const draw = () => {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "#FFCC00" : "#FFFFFF";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
      }

      ctx.fillStyle = "#00FF00";
      ctx.beginPath();
      ctx.arc(food.x + box / 2, food.y + box / 2, box / 2, 0, Math.PI * 2);
      ctx.fill();

      let snakeX = snake[0].x;
      let snakeY = snake[0].y;

      if (d === "LEFT") snakeX -= box;
      if (d === "UP") snakeY -= box;
      if (d === "RIGHT") snakeX += box;
      if (d === "DOWN") snakeY += box;

      if (snakeX === food.x && snakeY === food.y) {
        currentScore++;
        setScore(currentScore);
        food = {
          x: Math.floor(Math.random() * 19 + 1) * box,
          y: Math.floor(Math.random() * 19 + 1) * box
        };
      } else {
        snake.pop();
      }

      let newHead = { x: snakeX, y: snakeY };

      if (snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(gameInterval);
        if (currentScore > (localStorage.getItem("snakeHighScore") || 0)) {
          localStorage.setItem("snakeHighScore", currentScore);
          setHighScore(currentScore);
          alert("NEW RECORD! 🏆 Score: " + currentScore);
        } else {
          alert("BOOM! Lab Exploded! 💥 Score: " + currentScore);
        }
        window.location.reload(); 
      }

      snake.unshift(newHead);
    };

    let gameInterval = setInterval(draw, 100);

    return () => {
      clearInterval(gameInterval);
      document.removeEventListener("keydown", direction);
    };
  }, []);

  return (
    <div style={{ textAlign: 'center', background: '#000066', minHeight: '100vh', color: '#FFCC00', padding: '20px' }}>
      <h1>🧪 CHEMICAL SNAKE 🧪</h1>
      <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
        Score: {score} | High Score: {highScore}
      </div>
      <canvas ref={canvasRef} width="400" height="400" style={{ border: '10px groove #FFCC00', background: '#000', borderRadius: '10px', boxShadow: '0 0 20px #FFCC00' }}></canvas>
      <br />
      <button onClick={() => navigate('/game')} style={{ marginTop: '20px', padding: '10px 20px', background: '#FFCC00', color: '#000066', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
        ← EXIT LAB
      </button>
    </div>
  );
};

export default MyGame;