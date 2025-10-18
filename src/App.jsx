import React, { Component } from "react";
import TodoContext from "./TodoContext";

class App extends Component {
  constructor() {
    super();
    this.state = {
      tasks: [],
      input: "",
    };
  }

  handleChange = (e) => {
    this.setState({ input: e.target.value });
  };

  addTask = () => {
    if (this.state.input === "") return;
    this.setState({
      tasks: [...this.state.tasks, this.state.input],
      input: "",
    });
  };

  deleteTask = (index) => {
    const tasks = this.state.tasks.filter((_, i) => i !== index);
    this.setState({ tasks });
  };

  render() {
    const contextValue = {
      tasks: this.state.tasks,
      input: this.state.input,
      handleChange: this.handleChange,
      addTask: this.addTask,
      deleteTask: this.deleteTask,
    };

    return (
      <TodoContext.Provider value={contextValue}>
        <TodoContext.Consumer>
          {(ctx) => (
            <div>
              <h2>To-Do List</h2>
              <input
                type="text"
                value={ctx.input}
                onChange={ctx.handleChange}
                placeholder="Enter task"
              />
              <button onClick={ctx.addTask}>Add</button>
              <ul>
                {ctx.tasks.map((task, index) => (
                  <li key={index}>
                    {task}{" "}
                    <button onClick={() => ctx.deleteTask(index)}>Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </TodoContext.Consumer>
      </TodoContext.Provider>
    );
  }
}

export default App;
