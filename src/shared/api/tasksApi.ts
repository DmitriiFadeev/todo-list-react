import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Task } from '../../entities/Task/model/types'

// Define a service using a base URL and expected endpoints
export const tasksApi = createApi({
	reducerPath: 'tasksApi',
	baseQuery: fetchBaseQuery({ baseUrl: '/fake-api' }),
	tagTypes: ['Task'],
	endpoints: builder => ({
		getTasks: builder.query<Task[], void>({
			queryFn: () => {
				const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
				return { data: tasks }
			},
			providesTags: ['Task'],
		}),
		addTask: builder.mutation<Task, Omit<Task, 'id'>>({
			queryFn: ({ text, completed = false, order = 0 }) => {
				const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
				const newTask = {
					id: Date.now().toString(),
					text,
					completed,
					order:
						tasks.length > 0
							? Math.max(...tasks.map((t: Task) => t.order)) + 1
							: 0,
				}

				tasks.push(newTask)
				localStorage.setItem('tasks', JSON.stringify(tasks))

				return { data: newTask }
			},
			invalidatesTags: ['Task'],
		}),
		updateTask: builder.mutation<Task, Task>({
			queryFn: updatedTask => {
				const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
				const taskIndex = tasks.findIndex((t: Task) => t.id === updatedTask.id)

				if (taskIndex !== -1) {
					tasks[taskIndex] = updatedTask
					localStorage.setItem('tasks', JSON.stringify(tasks))
				}

				return { data: updatedTask }
			},
			invalidatesTags: ['Task'],
		}),
		deleteTask: builder.mutation<{ success: boolean; id: string }, string>({
			queryFn: id => {
				const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
				const filteredTasks = tasks.filter((t: Task) => t.id !== id)
				localStorage.setItem('tasks', JSON.stringify(filteredTasks))

				return { data: { success: true, id } }
			},
			invalidatesTags: ['Task'],
		}),
		reorderTasks: builder.mutation<Task[], { tasks: Task[] }>({
			queryFn: ({ tasks }) => {
				localStorage.setItem('tasks', JSON.stringify(tasks))
				return { data: tasks }
			},
			invalidatesTags: ['Task'],
		}),
	}),
})

export const {
	useGetTasksQuery,
	useAddTaskMutation,
	useUpdateTaskMutation,
	useDeleteTaskMutation,
	useReorderTasksMutation,
} = tasksApi
