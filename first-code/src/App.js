// import React from 'react';
// import Header from './components/Header';
// import Main from './components/Main';
// import Footer from './components/Footer';

// function App() {
//   return (
//     <div>
//       <Header title="My React Application" /> {/* Passing prop */}
//       <Main />
//       <Footer />
//     </div>
//   );
// }

// export default App;


import React from 'react';
// import Header from './components/Header'; // Functional Component
import HeaderClass from './components/HeaderClass'; // Class Component
import Main from './components/Main';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      {/* <Header title="My React Application (Functional)" /> */}
      <HeaderClass title="My React Application (Class)" />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
