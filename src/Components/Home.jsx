import { useState, useEffect } from "react";

export default function Home() {
  const quotes = [
    "Chess is the gymnasium of the mind. – Blaise Pascal",
    "In life, as in chess, forethought wins. – Charles Buxton",
    "The blunders are all there on the board, waiting to be made. – Savielly Tartakower",
    "When you see a good move, look for a better one. – Emanuel Lasker",
    "Chess is the struggle against the error. – Johannes Zukertort",
  ];

  const [quote, setQuote] = useState("");
  const [funNumber, setFunNumber] = useState(0);

  useEffect(() => {
    // pick a random quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);

    // generate a random number for fun
    setFunNumber(Math.floor(Math.random() * 1000));
  }, []);

  return (
    <div>
      <h1>🏠 Home</h1>
      <p>Welcome to the Chess Dashboard!</p>

      <h2>💡 Random Chess Quote</h2>
      <blockquote style={{ fontStyle: "italic", margin: "10px 0" }}>
        {quote}
      </blockquote>

      <h2>🎲 Fun Random Number</h2>
      <p>
        Today’s lucky number is: <strong>{funNumber}</strong>
      </p>
    </div>
  );
}
