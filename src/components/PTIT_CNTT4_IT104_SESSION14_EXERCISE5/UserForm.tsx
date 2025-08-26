import React, { Component } from "react";

type UserState = {
  name: string;
  email: string;
  age: string;
  messerros: string;
  check: boolean;
};

export default class UserForm extends Component<{}, UserState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: "",
      messerros: "",
      check: false,
    };
  }

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    if (!name || !email || !age) {
      this.setState({
        messerros: "Không được để trống",
        check: false,
      });
    } else if (!email.includes("@")) {
      this.setState({
        messerros: "Email không hợp lệ",
        check: false,
      });
    } else if (parseInt(age) < 0) {
      this.setState({
        messerros: "Tuổi không được âm",
        check: false,
      });
    } else {
      this.setState({
        messerros: "",
        check: true,
      });
    }
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ ...this.state, [name]: value });
  };

  handleChangeDelete = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      messerros: "",
      check: false,
    });
  };

  render() {
    return (
      <div>
        <h3>Nhập thông tin người dùng</h3>

        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            placeholder="Họ và tên"
            onChange={this.handleChange}
            name="name"
            value={this.state.name}
          />
          <br />
          <input
            type="text"
            placeholder="Email"
            onChange={this.handleChange}
            name="email"
            value={this.state.email}
          />
          <br />
          <input
            type="number"
            placeholder="Tuổi"
            onChange={this.handleChange}
            name="age"
            value={this.state.age}
          />
          <br />

          <button type="submit" style={{ marginRight: "20px" }}>
            Gửi
          </button>
          <button type="button" onClick={this.handleChangeDelete}>
            Xóa tất cả
          </button>
          <br />
          {this.state.messerros && (
            <p style={{ color: "red" }}>{this.state.messerros}</p>
          )}
        </form>

        {this.state.check && (
          <div>
            <h4>Thông tin đã nhập:</h4>
            <p>Họ tên: {this.state.name}</p>
            <p>Email: {this.state.email}</p>
            <p>Tuổi: {this.state.age}</p>
          </div>
        )}
      </div>
    );
  }
}