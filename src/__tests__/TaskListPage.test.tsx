import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { store } from '../app/store'
import TaskListPage from '../pages/TaskListPage/TaskListPage'

describe('TaskListPage Component', () => {
	it('should render the task list page', () => {
		render(
			<Provider store={store}>
				<TaskListPage />
			</Provider>,
		)

		expect(screen.getByText(/Все/i)).toBeInTheDocument()
		expect(screen.getByText(/Активные/i)).toBeInTheDocument()
		expect(screen.getByText(/Выполненные/i)).toBeInTheDocument()
	})
})
