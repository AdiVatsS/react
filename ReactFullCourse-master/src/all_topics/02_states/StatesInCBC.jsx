import { Component } from "react";

class StatesInCBC extends Component {

    state = {value : "Hello"}
    updateState = () => {
        this.setState({value : "Bye"});
    }


     render(){
        console.log(this);  // current class object
        
        
        return(
            <div>
                <h1>States In CBC {this.state.value}</h1>
                <button onClick={this.updateState}>Update</button>
            </div>
        )
     }
}
export default StatesInCBC;