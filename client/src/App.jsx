import { useState } from "react";
import List from "./components/List";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id ? { ...todo, completed: !todo.completed } : todo;
      }),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo)),
    );
  };
  return (
    <>
      <div className="h-screen w-screen flex justify-center items-center">
        <div className="bg-white w-full max-w-md p-6 rounded-xl shadow h-fit">
          <h1 className="text-2xl font-bold mb-5 text-center text-blue-700">
            Todo App
          </h1>

          <form onSubmit={addTodo} className="flex gap-2 mb-4">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 border border-gray-300  px-3 py-2 rounded-xl outline-none focus:border-blue-500"
              placeholder="Enter Your Todo"
            />
            <button
              className="p-3 bg-blue-500 text-white rounded-xl hover:bg-blue-700 cursor-pointer"
              type="submit"
            >
              Add Todo
            </button>
          </form>
          {todos.length === 0 && (
            <p className="text-gray-400 flex justify-center items-center">
              No todo created !
            </p>
          )}

          <List
            data={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        </div>
      </div>
    </>
  );
};

export default App;
