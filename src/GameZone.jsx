import React from 'react';
import { Link } from 'react-router-dom';

const GameZone = () => {
  const games = [
    {
      id: 1,
      title: "Hangaroo",
      desc: "Hone your vocabulary skills with this addictive word game. Perfect for logic training!",
      img: "./pics/Hangaroo_Logo.jpg",
      link: "https://www.primarygames.com/langarts/hangaroo/",
      isExternal: true
    },
  {
  id: 2,
  title: "My Custom Game",
  desc: "A special game project I made myself...",
  img: "./pics/Snake_Logo.png",
  link: "/my-game",
  isExternal: false
},
    {
      id: 3,
      title: "Atomic Labs",
      desc: "Inspired by my scientist narratives! Mix the right chemicals to survive.",
      img: "./pics/Atomic_Logo.webp",
      link: "https://www.bbc.co.uk/games/embed/bitesize-ks3-science-atomic-labs",
      isExternal: true
    }
  ];

  return (
    <main className="content-area">
      <section className="hero">
        <h1>GAME ZONE</h1>
        <p>Welcome, Member! This is your exclusive access to my favorite web games.</p>
        <div className="guest-links" style={{ marginTop: '15px' }}>
          <Link to="/about">ABOUT ME</Link>
          <span style={{ margin: '0 10px', textDecoration: 'underline', fontWeight: 'bold' }}>[GAME ZONE]</span>
        </div>
      </section>

      <div className="game-grid">
        {games.map((game) => (
          <div key={game.id} className="preview-card game-card">
            <img src={game.img} alt={game.title} className="game-img" />
            <h4>{game.title}</h4>
            <p style={{ fontSize: '0.9rem', margin: '10px 0' }}>{game.desc}</p>
            
            {game.isExternal ? (
              <a href={game.link} target="_blank" rel="noopener noreferrer" className="game-btn">
                PLAY NOW →
              </a>
            ) : (
              <Link to={game.link} className="game-btn">
                TRY GAME →
              </Link>
            )}
          </div>
        ))}
      </div>
    </main>
  );
};

export default GameZone;