import { createSlice, nanoid } from "@reduxjs/toolkit";

const initalState = {
  todos: [{ id: 1, text: "hello world" }],
};

export const todoSlice = createSlice({
  initialState,
  name: "todos",
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload.id);
    },
    updateTodo: (state, action) => {
      state.todos = state.todos.map((todo) => {
        if (todo.id == action.payload.id) {
          return { ...todo, text: action.payload.text };
        }
        return todo;
      });
    },
  },
});

export const {addTodo,removeTodo,updateTodo} = todoSlice.actions
export default todoSlice.reducer 
