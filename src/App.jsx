
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import './styles/components.css';

export default function App() {
  return (
    <div className="app-container">
      <Header/>

      <main>
        <Dashboard/>
        <TaskFilters/>
        <TaskList/>
      </main>
      
    </div>
  )
}
