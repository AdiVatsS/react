import React, { Component } from 'react'

export default class LifeCycleInCBC extends Component {

    state = {count : 0}

    componentDidMount(){
      console.log("Component mounted");

       this.intervalId  = setInterval(()=>{
        console.log("API CALL");
        
      },2000)
      
    }

    componentDidUpdate(){
      console.log("Component updated");
    }

    componentWillUnmount(){
      console.log("Component Unmounted");

      clearInterval(this.intervalId);
    }

    increment = () => this.setState({count : this.state.count+1})
  render() {
    return (
      <div>
        <h1>LifeCycleInCBC</h1>
        <h2>count = {this.state.count}</h2>
        <button onClick={this.increment}>Update</button>
      </div>
    )
  }
}
