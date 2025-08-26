import React, { Component } from 'react'

interface ButtonProps {
    nameButton: string[]
}
export default class ButtonCss extends Component<{}, ButtonProps> {
  constructor(props: {}) {
        super(props);
        this.state = {
            nameButton: ["Primary","Secondary","Success","Danger","Warning", "Info", "Light", "Dark", "Link"]
        }
    }
  render() {
    return (
      <div className='div'>
        {this.state.nameButton.map((but, index) => {
            return <button key={index} className={but}>{but}</button>
        })}
      </div>
    )
  }
}
