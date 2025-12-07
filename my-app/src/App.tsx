import bananaImage from "./assets/banana-welcome.png";
import "./App.css";

function App() {
  return (
    <>
      <div className="main-container">
        <h1>The Daily Banana</h1>
        <img src={bananaImage} alt="banana" className="banana-img" />
      </div>
    </>
  );
}

export default App;
