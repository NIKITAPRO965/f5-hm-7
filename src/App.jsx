

import { Component } from 'react'
import './App.css'
import task from "./task.json"
import TaskList from './components/TaskList/TaskList'
// import initialState from "./user.json"
// import style from "./components/Users.module.css"


// class App extends Component{
//   state = {
//     users: initialState,
//     filtered:"",
//   }

//   deleteUsers = (id) => {
//   this.setState((prev) => ({users: prev.users.filter((user) => user.id !== id)}))
//  }

//  hendleInput = (event) => {
//   this.setState({
//     filtered: event.target.value
//   })
//  }

//   render(){
//     const filteredUsers = this.state.users.filter((user)=>user.name.toLowerCase().includes(this.state.filtered.toLowerCase()))
//     return (
//       <>
//       <input value={this.state.filtered} name='filtered' onChange={this.hendleInput} type="text" />
//       <ul className={style.list}>
//         {filteredUsers.map((user) => {
//     return (
//     <li key={user.id} className={style.item}>
//       <h2>{user.name}</h2>
//       <p>{user.category}</p>
//       <p>{user.price}</p>
//       <p>{user.rating}</p>
//       <p>{user.inStock ? "true" : "false"}</p>
//       <p>{user.status}</p>
//       <button onClick={() => this.deleteUsers(user.id)} type='button' className={style.btn}>видалити</button>
//     </li>
//     )
//     })}
//       </ul>
//       </>
//     )
//   }
// }


class App extends Component {
  state = {
    tasks: task,
  }

  deleteTask = (id) => {
    this.setState((prev) => ({
      tasks: prev.tasks.filter((task) => task.id !== id),
    }));
  };

  render(){

  const { tasks } = this.state;
    return(
      <>
      <TaskList data={tasks} deleteTask={this.deleteTask}/>
      </>
    )
  }
  

   
}



export default App
