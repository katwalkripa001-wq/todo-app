import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (title === "") return;
    setTodos([...todos, { title, description }]);
    setTitle("");
    setDescription("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="p-4 bg-blue-50 min-h-screen">
      {/* Form */}
      <div className="border border-blue-300 p-3 bg-white w-72">
        <h2 className="font-bold mb-2 text-blue-700">Add Todo</h2>

        <p>Title</p>
        <input
          className="border border-blue-300 w-full p-1 mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <p>Description</p>
        <input
          className="border border-blue-300 w-full p-1 mb-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={addTodo}
          className="bg-blue-400 text-white px-3 py-1"
        >
          Add
        </button>
      </div>

      {/* List */}
      <div className="mt-4 w-72">
        <h2 className="font-bold mb-2 text-blue-700">Todo List</h2>

        {todos.map((todo, index) => (
          <div
            key={index}
            className="border border-blue-300 p-2 mb-2 bg-white"
          >
            <p className="font-medium">{todo.title}</p>
            <p className="text-sm">{todo.description}</p>

            <button
              onClick={() => deleteTodo(index)}
              className="bg-red-300 text-white px-2 py-1 mt-1 text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
