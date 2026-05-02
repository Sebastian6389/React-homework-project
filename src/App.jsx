import React from "react";
import ListComponent from "./ListComponent";
import CounterComponent from "./CounterComponent";
import FormComponent from "./FormComponent";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>React Homework App</h1>

      <ListComponent initialItems={["Apple", "Banana", "Orange"]} />

      <CounterComponent />

      <FormComponent />
    </div>
  );
}

export default App; 