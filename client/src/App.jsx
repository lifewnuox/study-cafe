import './App.css'

function App() {

  return (
    <div className="cafe">

      <h1>☕ Study Café</h1>

      <p>
        Welcome to the virtual study room 📚
      </p>


      <div className="room">

        <div className="bookshelf">
          📚 📚 📚 📚 📚
          <br />
          Bookshelf
        </div>


        <div className="student">
          👩‍🎓
          <p>Student 1</p>
        </div>


        <div className="student">
          👨‍💻
          <p>Student 2</p>
        </div>


      </div>


      <button>
        Start Studying
      </button>


    </div>
  )
}

export default App