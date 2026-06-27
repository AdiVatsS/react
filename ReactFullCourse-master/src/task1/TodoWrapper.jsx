import React, { useState } from "react";
import CreateTodo from "./CreateTodo";
import DisplayTodo from "./DisplayTodo";
import style from "./TodoWrapper.module.css";


const TodoWrapper = () => {
  const [todo, setTodo] = useState("");
  const [allTodos, setAllTodos] = useState([]);
  const handleTodo = (e) => setTodo(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Creating new todo objects.
    let newTodo = {
      id: Date.now(),
      text: todo,
    };
    console.log(newTodo);
    setAllTodos([...allTodos, newTodo]); // Storing all todos

    setTodo(""); // Clearing input field
  };

  const handleDelete = (todo) => {
    console.log("Deleted -----> ", todo);

    let filteredTodo = allTodos.filter((ele) => {
      return ele.id != todo.id;
    });
    setAllTodos(filteredTodo);
  };

  const handleUpdate = (todo) => {
    let todoToBeUpdate = allTodos.find((ele) => {
      return ele.id == todo.id;
    });
    setTodo(todoToBeUpdate.text);
    handleDelete(todo);
  };

  return (
    <div id={style.TodoWrapper} className={style.todoWrapper}>
      <CreateTodo
        todo={todo}
        handleTodo={handleTodo}
        handleSubmit={handleSubmit}
      />
      <DisplayTodo
        allTodos={allTodos}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />
    </div>
  );
};

export default TodoWrapper;
