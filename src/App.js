import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [passwords, setPasswords] = useState(() => {

    const savedPasswords = localStorage.getItem("passwords");

    return savedPasswords
      ? JSON.parse(savedPasswords)
      : [];

  });

  const [search, setSearch] = useState("");

  const [showPasswords, setShowPasswords] = useState(false);

  const [editId, setEditId] = useState(null);

  useEffect(() => {

    localStorage.setItem(
      "passwords",
      JSON.stringify(passwords)
    );

  }, [passwords]);

  function addPassword() {

    if (
      website.trim() === "" ||
      username.trim() === "" ||
      password.trim() === ""
    ) {
      alert("Please Fill All Fields");
      return;
    }

    if (editId) {

      const updatedPasswords = passwords.map((item) => {

        if (item.id === editId) {

          return {
            ...item,
            website,
            username,
            password
          };
        }

        return item;
      });

      setPasswords(updatedPasswords);

      setEditId(null);

    } else {

      const newPassword = {
        id: Date.now(),
        website,
        username,
        password,
      };

      setPasswords([...passwords, newPassword]);
    }

    setWebsite("");
    setUsername("");
    setPassword("");
  }

  function deletePassword(id) {

    const updatedPasswords = passwords.filter(
      (item) => item.id !== id
    );

    setPasswords(updatedPasswords);
  }

  const filteredPasswords = passwords.filter((item) =>
    item.website.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <div className="card">

        <h1>Password Manager</h1>

        <div className="input-section">

          <input
            type="text"
            placeholder="Enter Website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type={showPasswords ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={addPassword}>
            {editId ? "Update Password" : "Add Password"}
          </button>

        </div>

        <div className="search-section">

          <input
            type="text"
            placeholder="Search Website"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="checkbox-section">

            <input
              type="checkbox"
              id="showPasswords"
              onChange={() =>
                setShowPasswords(!showPasswords)
              }
            />

            <label htmlFor="showPasswords">
              Show Passwords
            </label>

          </div>

        </div>

        <ul>

          {filteredPasswords.length === 0 ? (

            <p className="empty-text">
              No Passwords Added
            </p>

          ) : (

            filteredPasswords.map((item) => (

              <li key={item.id}>

                <div className="details">

                  <p>
                    <strong>Website:</strong> {item.website}
                  </p>

                  <p>
                    <strong>Username:</strong> {item.username}
                  </p>

                  <p>
                    <strong>Password:</strong>{" "}
                    {showPasswords
                      ? item.password
                      : "••••••"}
                  </p>

                </div>

                <div className="button-group">

                  <button
                    className="edit-btn"
                    onClick={() => {

                      setWebsite(item.website);

                      setUsername(item.username);

                      setPassword(item.password);

                      setEditId(item.id);

                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deletePassword(item.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </li>
            ))
          )}

        </ul>

      </div>

    </div>
  );
}

export default App;