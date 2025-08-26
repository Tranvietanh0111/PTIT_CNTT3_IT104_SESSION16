import React, { Component } from 'react'

type Subject = {
    subject: string[]
}
export default class SubjectList extends Component<{}, Subject> {
    constructor(props: {}) {
        super (props);
        this.state = {
            subject: ["Toán", "Văn", "Anh"]
        }
    }
  render() {
    return (
      <div>
        <h3>Danh sách môn học</h3>
        <ul>
            {
                this.state.subject.map((item) => {
                    return <li>{item}</li>
                })
            }
        </ul>
      </div>
    )
  }
}
