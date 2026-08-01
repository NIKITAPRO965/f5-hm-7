









import { Component } from 'react'
import './App.css'
import CounterValue from './components/CounterValue'
import Button from './components/Button'


class App extends Component{

  state = {
    count: 0,
    users: [
      {
    id: 1,
    name: "Nikita",
    age: 16,
  },
  {
    id: 2,
    name: "Alex",
    age: 18,
  },
  {
    id: 3,
    name: "Maria",
    age: 17,
  },
    ],
  }

  hendleMinus =() => {
    this.setState((prev)=>({
      count: prev.count -1
    }))
  }

  hendlePlus =() => {
    this.setState((prev)=>({
      count: prev.count +1
    }))
  }



  render(){
    const {count, users} = this.state

    return (
    <>
      <CounterValue value={count}/>
      <div>
        <Button text="Minus" onClick={this.hendleMinus}/>
        <Button text="Plus" onClick={this.hendlePlus}/>
      
      </div>
      <ul>{users.map(({id, name, age})=>{
        return (
          <li key={id}>
            <h2>{name}</h2>
            <p>{age}</p>
          </li>
        )
      })}</ul>
    </>
  )
  }
}


export default App
