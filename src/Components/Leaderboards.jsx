import { useState, useEffect } from "react";

export default function Leaderboards() {
  const [blitz, setBlitz] = useState([]);
  const [bullet, setBullet] = useState([]);
  const [rapid, setRapid] = useState([]);

  useEffect(() => {
    fetch("https://lichess.org/api/player/top/10/blitz")
      .then((response) => response.json())
      .then((data) => {
        setBlitz(data);
      });
  }, []);

  useEffect(() => {
    fetch("https://lichess.org/api/player/top/10/classic")
      .then((response) => response.json())
      .then((data) => {
        setBullet(data);
      });
  }, []);

  useEffect(() => {
    fetch("https://lichess.org/api/player/top/10/rapid")
      .then((response) => response.json())
      .then((data) => {
        setRapid(data);
        console.log(data);
      });
  }, []);
  return (
    <div>
      <h1>Leaderboards Page</h1>
      <p>This is the leaderboards page.</p>
      {JSON.stringify(rapid)}
      <div>
        <h2>Blitz</h2>
        <ul>
          {blitz.map((player) => (
            <li key={player.id}>{player.name}</li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Bullet</h2>
        <ul>
          {bullet.map((player) => (
            <li key={player.id}>{player.name}</li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Rapid</h2>
        <ul>
          {rapid.map((player) => (
            <li key={player.id}>{player.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
