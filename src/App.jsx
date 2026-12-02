
import React from 'react'
import './App.css'
import { useState } from 'react'

const App = () => {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repo , setrepo ] = useState([]);

  async function searchUser(e) {
    try {
      e.preventDefault();
      setLoading(true);

      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("UserNotFound");
      }

      const data = await res.json();
      setUser(data);
      console.log(data);

      const repoUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;
      const repoRes = await fetch(repoUrl);
      const repoData = await repoRes.json();
      setrepo(repoData);
    }

    catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='container'>
      <h1>Git Hub Profile Viewer</h1>

      <form action="" onSubmit={searchUser}>
        <input
          type="search"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button>Search</button>
      </form>

      <div className="profile">
        {user && (
          <div className="profile-data">
            <img src={user.avatar_url} alt={user.login} />
            <h2>{user.login}</h2>
          </div>
        )}
      </div>

      <div className="repo">
        {
          repo.length > 0 && (
            <div>
              <h1>Repository Details</h1>

              {
                repo.map((val) => {
                  return <h2 key={val.id}>{val.name}</h2>
                })
              }
            </div>
          )
        }
      </div>
    </div>
  )
}

export default App
