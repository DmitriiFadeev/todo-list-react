import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.scss'
import TaskListPage from './pages/TaskListPage/TaskListPage'
import TaskPage from './pages/TaskPage/TaskPage'

function App() {
	return (
		<Router>
			<div className='App'>
				<header className='App-header'>
					<h1>Todo List Application</h1>
				</header>
				<main>
					<Routes>
						<Route path='/' element={<TaskListPage />} />
						<Route path='/task/:id' element={<TaskPage />} />
					</Routes>
				</main>
			</div>
		</Router>
	)
}

export default App
