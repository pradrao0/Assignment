import axios from "axios";
import { useState } from "react";
import Dashboard from "./Dashboard";

function App() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  async function register() {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        {
          username: username,
          password: password,
        }
      );

      alert(response.data.message);

    } catch (error) {

      if (error.response) {
        alert(JSON.stringify(error.response.data));
      }
    }
  }

  async function login() {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/api/token/",
        {
          username: username,
          password: password,
        }
      );

      localStorage.setItem("access", response.data.access);

      setLoggedIn(true);

      alert("Login successful");

    } catch (error) {

      alert("Invalid credentials");
    }
  }

  if (loggedIn) {
    return <Dashboard />;
  }

  return (
    <div>

      <h1>{isLogin ? "Login" : "Register"}</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={isLogin ? login : register}>
        {isLogin ? "Login" : "Register"}
      </button>

      <br />
      <br />

      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Go to Register" : "Go to Login"}
      </button>

    </div>
  );
}

export default App;