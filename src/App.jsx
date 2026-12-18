
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import EmptyState from './components/EmptyState.jsx';
import lista from './assets/img/lista.png';
import error from './assets/img/error.svg';
import './styles/components.css';

export default function App() {
  return (
    <div className="app-container">
      <Header/>

      <main>
        <Dashboard/>
        <TaskFilters/>
        <EmptyState src={lista} titulo="No tasks yet" description="Create your first task to get started." buttonText="Create Task"/>
        
      </main>
    </div>
  )
}
