import React, { Component } from 'react'

type State = {
    isLoggedIn: boolean;
}

export default class Bai2 extends Component<{}, State> {
    constructor(props: {}){
        super(props)
        this.state = {
            isLoggedIn: false
        }
    }
    handleClick = () => {
        this.setState({isLoggedIn:! this.state.isLoggedIn})
    }
  render() {
    return (
      <div>
        {this.state.isLoggedIn ? (
            <div>
              <p>Xin chào User</p>
              <button onClick = {this.handleClick}>Đăng xuất</button>
            </div>
        ) : <div>
               <p>Vui lòng đăng nhập</p>
               <button onClick = {this.handleClick}>Đăng nhập</button>
            </div>
        }
      </div>
    )
  }
}
