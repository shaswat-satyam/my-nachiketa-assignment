import { useState } from "react";

function getUserData(username, setUser) {
  const url = `https://lichess.org/api/user/${username}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      setUser(data);
    });
}

export default function Profile() {
  const [user, setUser] = useState({});
  return (
    <div>
      <div>
        <h1>Profile Page</h1>
        <form>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" />
          <button
            onClick={(e) => {
              e.preventDefault();
              const username = document.getElementById("username").value;
              getUserData(username, setUser);
            }}
          >
            Submit
          </button>
        </form>
      </div>
      <div>
        <h2>User Info</h2>
        {user && user.username ? (
          <>
            <p>Username: {user.username}</p>
            <p>Bio: {user.Bio}</p>
            <p>Number of games played: {user.count.all}</p>
            <p>Profile image: {user.profileImage}</p>
          </>
        ) : (
          <p>No user data available</p>
        )}
      </div>
    </div>
  );
}
