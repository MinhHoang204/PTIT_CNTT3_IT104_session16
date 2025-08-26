import React, { Component } from "react";

interface State {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
}

export default class UserForm extends Component<{}, State> {
  state: State = {
    name: "",
    email: "",
    age: "",
    error: "",
    submitted: false,
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
      error: "",
    } as unknown as Pick<State, keyof State>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    if (!email.includes("@")) {
      this.setState({ error: "Email không hợp lệ", submitted: false });
      return;
    }

    if (Number(age) < 0) {
      this.setState({ error: "Tuổi không được âm", submitted: false });
      return;
    }

    this.setState({ error: "", submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    });
  };

  render() {
    const { name, email, age, error, submitted } = this.state;

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="bg-white p-8 rounded-xl shadow-lg w-96">
          <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
            Nhập thông tin người dùng
          </h1>

          <form onSubmit={this.handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              value={name}
              placeholder="Họ tên"
              onChange={this.handleChange}
              className="p-2 rounded-md bg-cyan-300 outline-none"
            />
            <input
              type="text"
              name="email"
              value={email}
              placeholder="Email"
              onChange={this.handleChange}
              className="p-2 rounded-md bg-cyan-300 outline-none"
            />
            <input
              type="number"
              name="age"
              value={age}
              placeholder="Tuổi"
              onChange={this.handleChange}
              className="p-2 rounded-md bg-cyan-300 outline-none"
            />

            {error && <p className="text-red-500">{error}</p>}

            <div className="flex justify-between">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Gửi
              </button>
              <button
                type="button"
                onClick={this.handleReset}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Xóa tất cả
              </button>
            </div>
          </form>

          {submitted && !error && (
            <div className="mt-6 p-4 bg-green-100 rounded-md">
              <h2 className="font-bold mb-2">Thông tin người dùng:</h2>
              <p>Họ tên: {name}</p>
              <p>Email: {email}</p>
              <p>Tuổi: {age}</p>
            </div>
          )}
        </div>
      </div>
    );
  }
}
