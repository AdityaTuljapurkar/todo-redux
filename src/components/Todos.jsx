import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateTodo, removeTodo } from "../features/todoSlice";

function Todos() {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState("");

    return (
        <div className="max-w-2xl mx-auto p-3 border-2 border-gray-600">
            {/* <h1 className="text-3xl font-bold text-gray-200 mb-8 text-center">
                📝 My Todo List
            </h1> */}
            
            {todos.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-6xl mb-4">🎉</div>
                    <span className="text-xl text-gray-400 font-medium">
                        WOW so empty! Add your first todo.
                    </span>
                </div>
            ) : (
                <ul className="space-y-3">
                    {todos.map((todo) => (
                        <li 
                            key={todo.id} 
                            className="bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-4 border border-gray-700"
                        >
                            <div className="flex items-center gap-3">
                                {todo.id === editId ? (
                                    <input 
                                        className="flex-1 px-4 py-2 text-gray-200 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-500 transition-all duration-200 text-base font-medium"
                                        value={editData}
                                        onChange={(e) => setEditData(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                dispatch(updateTodo({ id: editId, text: editData }));
                                                setEditId(null);
                                            }
                                            if (e.key === 'Escape') {
                                                setEditId(null);
                                            }
                                        }}
                                        autoFocus
                                        placeholder="Enter your todo..."
                                    />
                                ) : (
                                    <span className="flex-1 text-gray-200 text-base font-medium py-2 px-2 rounded-lg hover:bg-gray-700 transition-colors duration-200">
                                        {todo.text}
                                    </span>
                                )}
                                
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={() => dispatch(removeTodo({ id: todo.id }))}
                                        className="w-10 h-10 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 border border-gray-600 flex items-center justify-center text-lg"
                                        title="Delete todo"
                                    >
                                        🗑️
                                    </button>
                                    
                                    <button 
                                        onClick={() => {
                                            if (editId === todo.id) {
                                                dispatch(updateTodo({ id: editId, text: editData }));
                                                setEditId(null);
                                            } else {
                                                setEditData(todo.text);
                                                setEditId(todo.id);
                                            }
                                        }}
                                        className="w-10 h-10 bg-gray-600 hover:bg-gray-500 text-gray-200 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 border border-gray-500 flex items-center justify-center text-lg"
                                        title={editId === todo.id ? "Save changes" : "Edit todo"}
                                    >
                                        {editId === todo.id ? "💾" : "✏️"}
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Todos;
