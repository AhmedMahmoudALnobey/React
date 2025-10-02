import { useState } from "react";

function TodoItem({ todoText, setTodoItems, todoItems, id }) {
  const [isSelected, setIsSelected] = useState(false);

  function handleDelete(id) {
    setTodoItems(todoItems.filter((item) => item.id !== id));
  }

  return (
    <>
      <li
        className={`py-3 px-4 rounded-lg transition-all duration-200 ease-in-out ${
          isSelected ? "line-through text-gray-400 bg-gray-100" : "text-gray-800"
        } shadow-sm border-b border-gray-200`}
      >
        <div className="flex items-center justify-between">
          <label
            htmlFor="todo1"
            className="block w-full cursor-pointer flex justify-between items-center"
          >
            <span
              className={`text-base sm:text-lg font-medium ${
                isSelected ? "text-gray-500" : "text-gray-800"
              }`}
            >
              {todoText}
            </span>
          </label>

          <div className="flex space-x-2">
            <button
              onClick={() => setIsSelected(!isSelected)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                isSelected
                  ? "bg-yellow-400 hover:bg-yellow-300 text-gray-800"
                  : "bg-green-500 hover:bg-green-400 text-white"
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600`}
            >
              {isSelected ? "Uncomplete" : "Complete"}
            </button>
            <button
              onClick={() => handleDelete(id)}
              className="px-4 py-1 rounded-full text-sm font-medium text-white bg-red-500 hover:bg-red-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      </li>
    </>
  );
}

export default TodoItem;