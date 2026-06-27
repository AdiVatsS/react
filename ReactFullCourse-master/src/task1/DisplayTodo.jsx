import style from "./DisplayTodo.module.css";
const DisplayTodo = (props) => {
  let { allTodos, handleDelete, handleUpdate } = props;

  return (
    <ul className={style.todoList}>
      <div>
        {allTodos.length === 0 ? (
          <h1>No todos available...</h1>
        ) : (
          allTodos.map((todo) => {
            return (
              <div key={todo.id} className={style.todoItem}>
                <h3>{todo.text}</h3>
                <div className={style.todoActions}>
                  <button onClick={() => handleUpdate(todo)}>update</button>
                  <button onClick={() => handleDelete(todo)}>delete</button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </ul>
  );
};

export default DisplayTodo;
