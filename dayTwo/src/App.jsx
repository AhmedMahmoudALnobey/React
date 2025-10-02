import { useState } from "react";
import "./App.css";
import Register from "./components/Register/Register.jsx";
import TodoList from "./components/TodoList/TodoList.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
       {/*<Register />*/}
      <TodoList />
    </>
  );
}

export default App;
