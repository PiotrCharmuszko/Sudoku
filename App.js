import './App.css';
import React, { useState } from 'react';

function App() {
  const [value, setValue] = useState(0);

  const handleButtonClick = (newValue) => {
    setValue(newValue);
  }

  const fillBoard = () => {
    
  }
  return (
    <div className="App">
      <header>Sudoku</header>
      <div className= "boardContainer">
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>

      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      <button className= "btnBoard" onClick={() => fillBoard()}></button>
      </div>
      <div className= "buttonContainer">
      <button className= "btnSetValue" onClick={() => handleButtonClick(1)}>1</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(2)}>2</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(3)}>3</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(4)}>4</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(5)}>5</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(6)}>6</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(7)}>7</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(8)}>8</button>
      <button className= "btnSetValue" onClick={() => handleButtonClick(9)}>9</button>
      </div>
    </div>
  );
}

export default App;
