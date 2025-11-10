import "./App.css";
import Progress from "./components/Progress";
import Alert from "./components/Alert";
import ListGroup from "./components/ListGroup";
import BtnGroup from "./components/BtnGroup";

function App() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Simple Components</h1>
      
      <div className="mb-5">
        <Progress percentage={40} />
      </div>

      <hr className="my-5" />

      <div className="mb-5">
        <Alert type="warning" text="What is love?" />
      </div>

      <hr className="my-5" />

      <div className="mb-5">
        <ListGroup>
          <p>one</p>
          <p>two</p>
          <p>three</p>
        </ListGroup>
      </div>

      <hr className="my-5" />

      <div className="mb-5">
        <BtnGroup />
      </div>
    </div>
  );
}

export default App;
