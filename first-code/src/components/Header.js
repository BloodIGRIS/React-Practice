import React from 'react';

function Header(props) {
  return (
    <header style={{ background: '#282c34', color: 'white', padding: '10px' }}>
      <h1>{props.title}</h1> {/* Using prop */}
    </header>
  );
}

export default Header;

