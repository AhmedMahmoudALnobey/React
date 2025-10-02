import { useState } from "react";
import TodoItem from "../TodoItem/TodoItem.jsx";

function TodoList() {
  const [todoItems, setTodoItems] = useState([
    { id: 1, text: "Finish project proposal" },
    { id: 2, text: "Buy groceries" },
    { id: 3, text: "Pay bills" },
  ]);
  const [todoText, setTodoText] = useState("");

  function handleAddedTask(e) {
    e.preventDefault();
    if (!todoText.trim()) return;
    const newTodoItem = {
      id: Date.now(),
      text: todoText.trim(),
    };
    setTodoItems([...todoItems, newTodoItem]);
    setTodoText("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden transition-transform duration-300 transform hover:scale-[1.01]">
         
          <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600">
            <h1 className="text-white font-extrabold text-3xl uppercase tracking-wide">
              To-Do List
            </h1>
          </div>

         
          <form onSubmit={handleAddedTask} className="p-6">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Add a task..."
                value={todoText}
                onChange={(e) => setTodoText(e.target.value)}
                className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
              >
                Add
              </button>
            </div>
          </form>

      
          <ul className="divide-y divide-gray-200 px-6 pb-6">
            {todoItems.length === 0 ? (
              <li className="py-4 text-center text-gray-500 italic">
                No tasks yet. Add one above!
              </li>
            ) : (
              todoItems.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todoText={todo.text}
                  id={todo.id}
                  setTodoItems={setTodoItems}
                  todoItems={todoItems}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TodoList;