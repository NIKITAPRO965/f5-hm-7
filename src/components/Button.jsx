

import { Component } from "react";



class Button extends Component{
    render(){
        const{onClick, text} = this.props
        return(
            <button onClick={onClick} type="button">{text}</button>
        )
    }
}





export default Button




