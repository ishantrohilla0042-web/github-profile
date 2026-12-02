import "./App.css";
import React, { useState } from "react";

const App = () => {
  const [username, setusername] = useState("");
  const [user, setuser] = useState(null);
  const [error, seterror] = useState("");
  const [loading, setloading] = useState(false);
  const [repo, setrepo] = useState([]);

  async function searchuser(e) {
    e.preventDefault();

    

    if (!username.trim()) {
      seterror("Please enter a username");
      return;
    }

    try {
      setloading(true);
      seterror("");
      setuser(null);
      setrepo([]);

      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;
      const res = await fetch(url);

      if (!res.ok) throw new Error("User not found");

      const data = await res.json();
      setuser(data);

      let url2 = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;
      const res2 = await fetch(url2);

      if (!res2.ok) throw new Error("Unable to fetch repositories");

      const data2 = await res2.json();
      setrepo(data2);
    } catch (err) {
      seterror(err.message);
    } finally {
      setloading(false);
    }
  }

  return (
    <div className="container">
      <h1>Github Profile Viewer</h1>

      <form onSubmit={searchuser}>
        <input
          type="search"
          value={username}
          onChange={(e) => setusername(e.target.value)}
          placeholder="Enter GitHub username"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="profile">
        {user && (
          <div className="profile-data">
            <img src={user.avatar_url} alt="Profile" />
            <h2>{user.login}</h2>
            <h2>{user.name}</h2>
            <a href={user.html_url} target="_blank" rel="noreferrer">
              View Github Profile
            </a>
          </div>
        )}
      </div>

      <div className="repo">
        {repo.length > 0 && (
          <div>
            <h1>Repository Detail</h1>
            {repo.map((val) => (
              <span key={val.id}>
                <a href={val.html_url} target="_blank" rel="noreferrer">
                  {val.name}
                </a>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;