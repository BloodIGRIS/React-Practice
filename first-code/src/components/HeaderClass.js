import React, { Component } from 'react';

class HeaderClass extends Component {
  render() {
    return (
      <header style={{ background: '#282c34', color: 'white', padding: '10px' }}>
        <h1>{this.props.title}</h1> {/* Using props in class component */}
      </header>
    );
  }
}

export default HeaderClass;  
