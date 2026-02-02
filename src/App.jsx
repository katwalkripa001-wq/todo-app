import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";


function App() {
  const [todoLists, setTodoLists] = useState([]);

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="border border-gray-500 p-6 w-[420px] text-black">
        <TodoForm setTodoLists={setTodoLists} />
        <TodoList
          todoLists={todoLists}
          setTodoLists={setTodoLists}
        />
      </div>
    </div>
  );
}

export default App;

