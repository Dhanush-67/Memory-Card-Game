import { useState } from "react";
import "./styles/App.css";
import { Homepage } from "./components/homepage.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Homepage />
    </>
  );
}

export default App;
