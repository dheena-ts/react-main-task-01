import './index.css'
import React, {Component} from "react";

export default class PostClass extends Component{
    constructor(props){
        super(props);
        this.state={
            likes:0,
        }
    }
    handlelike=()=>{
        this.setState((prevState)=>({
            likes:prevState.likes+1,
        }))
    }
    render(){
        return(
            <div className="classCard">
                <h2>{this.props.title}</h2>
                <p>Likes: {this.state.likes}</p>
                <button onClick={this.handlelike}>Like❤️</button>
            </div>
        )
    }
}