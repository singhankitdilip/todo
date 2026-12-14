import { useState } from "react";

const List = ({ data, toggleTodo, deleteTodo, editTodo }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.title);
  };
  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    editTodo(id, editText);
    setEditingId(null);
  };

  return (
    <>
      <ul className="mt-5">
        {data.map((todo) => (
          <li
            key={todo._id}
            className="flex items-center gap-2 border  border-gray-200 rounded-lg px-3 py-2"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo._id)}
              className="w-4 h-4"
            />
            {editingId === todo._id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 border border-gray-300 px-2 py-1 rounded-lg outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => saveEdit(todo._id)}
                  className="bg-green-500 hover:bg-green-700 text-white p-2 rounded-xl cursor-pointer"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 hover:bg-gray-600 text-white p-2 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  className={`flex-1 ${todo.completed ? "line-through text-gray-400" : ""}`}
                >
                  {todo.title}
                </span>
                <button
                  onClick={() => startEdit(todo)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-xl cursor-pointer"
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white cursor-pointer p-2 rounded-xl"
                  onClick={() => deleteTodo(todo._id)}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

export default List;
