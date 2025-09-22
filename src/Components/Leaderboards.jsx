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
      {JSON.stringify(rapid["users"])}
      <div>
        <h2>Rapid</h2>
        <ul>
          {rapid.users.map((player) => (
            <div>
              <p>Name: {player.username}</p>
              <p>Id: {player.id}</p>
              <p>Title: {player.title}</p>
              <p> Rating: {player.perfs.rating}</p>
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
}
