import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import "./App.scss";
import Main from "./containers/Main";
import { StyleProvider } from "./contexts/StyleContext";

function App() {
  return (
    <div>
      <StyleProvider>
        <Router>
          <Switch>
            <Route path="/" component={Main} />
          </Switch>
        </Router>
      </StyleProvider>
    </div>
  );
}

export default App;
