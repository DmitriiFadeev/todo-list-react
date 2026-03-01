import {
	DragDropContext,
	Draggable,
	Droppable,
	DropResult,
} from '@hello-pangea/dnd'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TaskItem from '../../entities/Task/ui/TaskItem'
import AddTask from '../../features/addTask/ui/AddTask'
import {
	useDeleteTaskMutation,
	useGetTasksQuery,
	useReorderTasksMutation,
	useUpdateTaskMutation,
} from '../../shared/api/tasksApi'
import styles from './TaskListPage.module.scss'

const TaskListPage: React.FC = () => {
	const navigate = useNavigate()
	const { data: tasks = [], isLoading, isError } = useGetTasksQuery()
	const [deleteTask] = useDeleteTaskMutation()
	const [updateTask] = useUpdateTaskMutation()
	const [reorderTasks] = useReorderTasksMutation()
	const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

	if (isLoading) return <div>Загрузка задач...</div>
	if (isError) return <div>Ошибка при загрузке задач</div>

	const filteredTasks = tasks
		.filter(task => {
			if (filter === 'active') return !task.completed
			if (filter === 'completed') return task.completed
			return true
		})
		.sort((a, b) => a.order - b.order)

	const handleToggle = async (id: string) => {
		const task = tasks.find(t => t.id === id)
		if (task) {
			await updateTask({ ...task, completed: !task.completed })
		}
	}

	const handleDelete = async (id: string) => {
		await deleteTask(id)
	}

	const handleEdit = (id: string) => {
		navigate(`/task/${id}`)
	}

	const onDragEnd = (result: DropResult) => {
		if (!result.destination) return

		const items = Array.from(filteredTasks)
		const [reorderedItem] = items.splice(result.source.index, 1)
		items.splice(result.destination.index, 0, reorderedItem)

		// Update order property for all tasks
		const tasksWithNewOrder = items.map((task, index) => ({
			...task,
			order: index,
		}))

		reorderTasks({ tasks: tasksWithNewOrder })
	}

	return (
		<div className={styles.page}>
			<div className={styles.container}>
				<div className={styles.header}>
					<div className={styles.addTaskContainer}>
						<AddTask />
					</div>
					<div className={styles.filters}>
						<button
							className={filter === 'all' ? styles.active : ''}
							onClick={() => setFilter('all')}
						>
							Все
						</button>
						<button
							className={filter === 'active' ? styles.active : ''}
							onClick={() => setFilter('active')}
						>
							Активные
						</button>
						<button
							className={filter === 'completed' ? styles.active : ''}
							onClick={() => setFilter('completed')}
						>
							Выполненные
						</button>
					</div>
				</div>

				<div className={styles.tasksWrapper}>
					<DragDropContext onDragEnd={onDragEnd}>
						<Droppable droppableId='tasks'>
							{provided => (
								<div
									className={styles.tasksList}
									{...provided.droppableProps}
									ref={provided.innerRef}
								>
									{filteredTasks.length === 0 ? (
										<p className={styles.emptyState}>Нет задач</p>
									) : (
										filteredTasks.map((task, index) => (
											<Draggable
												key={task.id}
												draggableId={task.id}
												index={index}
											>
												{provided => (
													<div
														ref={provided.innerRef}
														{...provided.draggableProps}
														{...provided.dragHandleProps}
														className={styles.taskItemWrapper}
													>
														<TaskItem
															task={task}
															onToggle={handleToggle}
															onDelete={handleDelete}
															onEdit={handleEdit}
														/>
													</div>
												)}
											</Draggable>
										))
									)}
									{provided.placeholder}
								</div>
							)}
						</Droppable>
					</DragDropContext>
				</div>
			</div>
		</div>
	)
}

export default TaskListPage
