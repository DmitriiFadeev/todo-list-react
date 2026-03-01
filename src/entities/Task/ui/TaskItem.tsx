import React from 'react'
import { Link } from 'react-router-dom'
import { Task } from '../model/types'
import styles from './TaskItem.module.scss'

interface TaskItemProps {
	task: Task
	onToggle: (id: string) => void
	onDelete: (id: string) => void
	onEdit: (id: string) => void
}

const TaskItem: React.FC<TaskItemProps> = ({
	task,
	onToggle,
	onDelete,
	onEdit,
}) => {
	const formatDate = (dateString?: string) => {
		if (!dateString) return ''
		const date = new Date(dateString)
		return date.toLocaleString('ru-RU', {
			hour: 'numeric',
			minute: '2-digit',
			hour12: true,
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
		})
	}

	return (
		<div
			className={`${styles.taskItem} ${task.completed ? styles.completed : ''}`}
		>
			<label className={styles.checkboxWrapper}>
				<input
					type='checkbox'
					checked={task.completed}
					onChange={() => onToggle(task.id)}
					className={styles.checkbox}
				/>
				<span className={styles.checkmark}></span>
			</label>

			<div className={styles.content}>
				<Link
					to={`/task/${task.id}`}
					className={styles.text}
					style={{ textDecoration: 'none' }}
				>
					{task.text}
				</Link>
				{task.createdAt && (
					<span className={styles.timestamp}>{formatDate(task.createdAt)}</span>
				)}
			</div>

			<div className={styles.actions}>
				<button
					onClick={() => onEdit(task.id)}
					className={styles.iconBtn}
					title='Редактировать'
				>
					<svg
						width='16'
						height='16'
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
					>
						<path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
						<path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
					</svg>
				</button>
				<button
					onClick={() => onDelete(task.id)}
					className={styles.iconBtn}
					title='Удалить'
				>
					<svg
						width='16'
						height='16'
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
					>
						<polyline points='3 6 5 6 21 6' />
						<path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
					</svg>
				</button>
			</div>
		</div>
	)
}

export default TaskItem
