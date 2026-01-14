import './App.css';
import AddTasks from './Components/AddTasks';
import TasksList from './Components/TasksList';

function App() {
  return (
    <div>
      <h1>To Do List</h1>
      <TasksList/>
      <br/>
      <br/>
      <AddTasks/>
    </div>
  );
}

export default App;
