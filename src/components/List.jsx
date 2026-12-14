import { useState } from "react";

const List = ({ data, toggleTodo, deleteTodo, editTodo }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };
  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    editTodo(id, editText);
    setEditingId(null);
  };

  return (
    <>
      <ul className="mt-5">
        {data.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2 border  border-gray-200 rounded-lg px-3 py-2"
          >
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTodo(item.id)}
              className="w-4 h-4"
            />
            {editingId === item.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 border border-gray-300 px-2 py-1 rounded-lg outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => saveEdit(item.id)}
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
                  className={`flex-1 ${item.completed ? "line-through text-gray-400" : ""}`}
                >
                  {item.text}
                </span>
                <button
                  onClick={() => startEdit(item)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-xl cursor-pointer"
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white cursor-pointer p-2 rounded-xl"
                  onClick={() => deleteTodo(item.id)}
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
