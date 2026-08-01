import { Component } from "react";





class CounterValue extends Component{
    render(){
        return (
            <span>{this.props.value}</span>
        )
    }
}


export default CounterValue
