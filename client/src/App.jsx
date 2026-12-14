import { useEffect, useState } from "react";
import List from "./components/List";
import api from "./api/api";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data.todo);
    } catch (error) {
      console.log(error);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
      try {                                                                                               
    const res = await api.post("/todos", { title: text.trim() });                                      
    setTodos((prev) => [...prev, res.data]);              
    setText("");                                                                                       
   } catch (error) {                                                                                    
    console.log(error.response?.data?.message || error.message);                                       
  }
}

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t._id === id);
    if (!todo) return;
    try {
      const res = await api.put(`/todos/${id}`, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  const editTodo = async (id, newText) => {
    try {
      const res = await api.put(`/todos/${id}`, { title: newText.trim() });
      setTodos((prev) => prev.map((todo) => (todo._id === id ? res.data : todo)));
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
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
