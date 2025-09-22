import { useEffect, useState } from "react";

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    fetch("https://lichess.org/api/tournament")
      .then((res) => res.json()) // NDJSON, so get raw text
      .then((data) => {
        setTournaments(data);
      })
      .catch((err) => console.error("Error fetching tournaments:", err));
  }, []);

  return (
    <div>
      <h1>Tournaments Page</h1>
      <p>This is the tournaments page.</p>
      <div>
        {tournaments &&
          tournaments["started"] &&
          tournaments["started"].map((tournament) => (
            <div
              key={tournament.id}
              style={{
                border: "1px solid black",
                margin: "10px",
                padding: "10px",
              }}
            >
              <h2>{tournament.fullName}</h2>
              <p>Type: {tournament.system}</p>
              <p>State: {tournament.status}</p>
              <p>Number of players: {tournament.nbPlayers}</p>
              <p>
                Start time:{" "}
                {tournament.startsAt
                  ? new Date(tournament.startsAt).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
