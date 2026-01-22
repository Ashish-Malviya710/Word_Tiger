import './App.css';
import About from './Components/About';
import Contact from './Components/Contact';
import Navbar from './Components/Navbar';
import Text from './Components/Text';
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route
} from "react-router-dom";

function App() {
  const [text, setText] = useState("");

  return (
    <Router>
      <Navbar title="Word_Tiger" text={text} setText={setText} />

      <div className="text">
        <Switch>
          <Route path="/about">
            <About />
          </Route>

          <Route path="/home">
            <Text heading="Enter Text to analyze" text={text} setText={setText} />
          </Route>

          <Route path="/contact">
            <Contact />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

export default App;
