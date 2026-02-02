const TodoItem = ({ todo, index, todoLists, setTodoLists }) => {
  const deleteTodo = () => {
    setTodoLists(
      todoLists.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="border border-gray-500 p-3 mb-3">
      <p><b>Title:</b> {todo.title}</p>
      <p><b>Description:</b> {todo.description}</p>

      <button
        onClick={deleteTodo}
        className="border border-gray-500 px-3 py-1 mt-2"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
