import style from "../TaskList/TaskList.module.css"

function TaskList({ data, deleteTask }) {
  return (
    <ul className={style.list}>
      {data.map(({ id, text }) => {
        return (
          <li key={id} className={style.item}>
            <h2 className={style.title}>{text}</h2>
            <button onClick={() => deleteTask(id)} className={style.btn}>Видалити</button>
          </li>
        );
      })}
    </ul>
  )
}

export default TaskList
