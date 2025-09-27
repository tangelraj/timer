import React, { Component } from "react";

class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      time: new Date().toLocaleTimeString(),
    };
  }

  componentDidMount() {
    // Update time every second
    this.intervalID = setInterval(() => {
      this.setState({ time: new Date().toLocaleTimeString() });
    }, 1000);
  }

  componentWillUnmount() {
    // Clear interval when component unmounts
    clearInterval(this.intervalID);
  }

  render() {
    return (
      <div className="bg-indigo-500 text-white text-2xl font-bold p-6 rounded-lg shadow-md text-center">
        Current Time: {this.state.time}
      </div>
    );
  }
}

export default Timer;
