import React,{Component} from "react";

class MyClass extends Component{

    constructor(){
        super()
        // this.name='Virat Kohli';
        // this.city='Delhi'

        this.state={name:'Virat Kohli',city:'Delhi'}
    }

    change=()=>{
        this.setState({name:'Anuj'})
    }
    render(){
        return(
            <>
                <h1>Good Morning....!!!</h1>
                <p>Student name is {this.state.name}</p>
                <p>City: {this.state.city}</p>

                <button onClick={this.change}>Change</button>
            </>
        )
    }
}
export default MyClass;