import React, { Component } from 'react'
type Click = {
    countClick: number;
}
export default class ClickCounter extends Component<{}, Click> {
    constructor(props: {}) {
        super(props);
        this.state = {
            countClick: 0
        }
    }
    handleClick=() => {
        this.setState ( {
            countClick: this.state.countClick  +1,
        })
    }
  render() {
    return (
      <div>
        <h3>Click {this.state.countClick}</h3>
        <button onClick = {this.handleClick}>Click me!!!</button>
      </div>
    )
  }
}
