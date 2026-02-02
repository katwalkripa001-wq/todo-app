import TodoItem from "./TodoItem";

const TodoList = ({ todoLists, setTodoLists }) => {
  return (
    <div>
      <h2 className="font-semibold mb-3">Todo Lists</h2>

      {todoLists.map((todo, index) => (
        <TodoItem
          key={index}
          index={index}
          todo={todo}
          todoLists={todoLists}
          setTodoLists={setTodoLists}
        />
      ))}
    </div>
  );
};

export default TodoList;


