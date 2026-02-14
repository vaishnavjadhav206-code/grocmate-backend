import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then((res) => res.json())
      .then((data) => setMessage(JSON.stringify(data)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Grocmate Frontend</h1>
      <p>Backend Response:</p>
      <pre>{message || "Loading..."}</pre>
    </div>
  );
}

export default App;

