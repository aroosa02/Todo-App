
import { useState } from 'react';
import './ToDo.css';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Complete assignments.', completed: false },
    { id: 2, text: 'Build todo app', completed: true },
    { id: 3, text: 'Prepare for the quiz', completed: false }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (trimmed === '') {
      alert('Please enter a task (empty todo not allowed)');
      return;
    }
    const newTodo = {
      id: Date.now() + Math.random(),
      text: trimmed,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter(t => t.completed).length;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="todo-app">
      <h1>
         My Todo App
      </h1>

      <div className="add-todo">
        <input
          type="text"
          placeholder="e.g., Finish homework..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="New todo"
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="stats-row">
        <div className="count-group">
          <div className="count-item">
             Total <span className="count-number">{totalCount}</span>
          </div>
          <div className="count-item">
             Done <span className="count-number">{completedCount}</span>
          </div>
        </div>
        <button className="clear-btn" onClick={handleClearCompleted}>
          ✕ clear completed
        </button>
      </div>

      {todos.length === 0 ? (
        <div className="empty-message">
           no tasks! your day is free!
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                className="todo-check"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(todo.id)}
                aria-label="Delete task"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}

export default App;
// import { useState } from 'react'
// import './App.css' 


// function App() {

//   const [counter, setCounter] = useState(0)
//   const MIN_LIMIT = 0
//   const MAX_LIMIT = 100

//   const updateCounter = (value) => {
//     const newValue = counter + value
//     if (newValue >= MIN_LIMIT && newValue <= MAX_LIMIT) {
//       setCounter(newValue)
//     }
//   }
//   const resetCounter = () => {
//     setCounter(0)
//   }

//   const setManualValue = (event) => {
//     const newValue = parseInt(event.target.value)
//     if (!isNaN(newValue) && newValue >= MIN_LIMIT && newValue <= MAX_LIMIT) {
//       setCounter(newValue)
//     }
//   }
//   const getColorClass = () => {
//     if (counter > 0) return 'positive'
//     if (counter < 0) return 'negative'
//     return 'zero'
//   }

//   return (
//     <div className="container">
//       <h1>Enhanced Counter</h1>
//       <div className="counter-display">
//         <div id="countValue" className={getColorClass()}>
//           {counter}
//         </div>
//       </div>

//       <div className="button-group">
//         <button 
//           className="btn-increment" 
//           onClick={() => updateCounter(1)}
//           disabled={counter >= MAX_LIMIT}
//         >
//           +1
//         </button>
//         <button 
//           className="btn-increment" 
//           onClick={() => updateCounter(5)}
//           disabled={counter >= MAX_LIMIT}
//         >
//           +5
//         </button>
//         <button 
//           className="btn-increment" 
//           onClick={() => updateCounter(10)}
//           disabled={counter >= MAX_LIMIT}
//         >
//           +10
//         </button>
//       </div>

//       <div className="button-group">
//         <button 
//           className="btn-decrement" 
//           onClick={() => updateCounter(-1)}
//           disabled={counter <= MIN_LIMIT}
//         >
//           -1
//         </button>
//         <button 
//           className="btn-decrement" 
//           onClick={() => updateCounter(-5)}
//           disabled={counter <= MIN_LIMIT}
//         >
//           -5
//         </button>
//         <button 
//           className="btn-decrement" 
//           onClick={() => updateCounter(-10)}
//           disabled={counter <= MIN_LIMIT}
//         >
//           -10
//         </button>
//       </div>

//       <div className="button-group">
//         <button className="btn-reset" onClick={resetCounter}>
//           Reset
//         </button>
//       </div>

//       <div className="manual-input">
//         <input 
//           type="number" 
//           value={counter}
//           onChange={setManualValue}
//           min={MIN_LIMIT}
//           max={MAX_LIMIT}
//           placeholder="Enter number"
//         />
//         <span className="input-hint">Press Enter to set</span>
//       </div>

//       <div className="limits-info">
//         <span>Min: {MIN_LIMIT} | Max: {MAX_LIMIT}</span><br />
//         <small>Respecive button will be disabled when limits are reached</small>
//       </div>
//     </div>
//   )
// }

// export default App