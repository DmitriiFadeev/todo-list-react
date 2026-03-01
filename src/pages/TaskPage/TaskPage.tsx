import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { TaskFormValues } from '../../entities/Task/model/types'
import {
	useGetTasksQuery,
	useUpdateTaskMutation,
} from '../../shared/api/tasksApi'
import styles from './TaskPage.module.scss'

const TaskPage: React.FC = () => {
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()
	const { data: tasks = [], isLoading } = useGetTasksQuery()
	const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation()
	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
	} = useForm<TaskFormValues>()

	const task = tasks?.find(t => t.id === id)

	React.useEffect(() => {
		if (task) {
			setValue('text', task.text)
		}
	}, [task, setValue])

	if (isLoading)
		return (
			<div className={styles.page}>
				<div className={styles.container}>Загрузка задачи...</div>
			</div>
		)
	if (!task)
		return (
			<div className={styles.page}>
				<div className={styles.container}>Задача не найдена</div>
			</div>
		)

	const onSubmit = async (data: TaskFormValues) => {
		await updateTask({ ...task, text: data.text })
		navigate('/')
	}

	return (
		<div className={styles.page}>
			<div className={styles.container}>
				<div className={styles.card}>
					<h1 className={styles.title}>Редактировать задачу</h1>
					<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
						<div className={styles.inputGroup}>
							<label htmlFor='text' className={styles.label}>
								Текст задачи
							</label>
							<input
								id='text'
								{...register('text', {
									required: 'Текст задачи обязателен',
									minLength: {
										value: 1,
										message: 'Текст задачи не может быть пустым',
									},
								})}
								className={styles.input}
								placeholder='Введите текст задачи...'
							/>
							{errors.text && (
								<span className={styles.error}>{errors.text.message}</span>
							)}
						</div>
						<div className={styles.buttonGroup}>
							<button
								type='submit'
								disabled={isUpdating}
								className={styles.saveButton}
							>
								{isUpdating ? 'Сохранение...' : 'Сохранить'}
							</button>
							<button
								type='button'
								onClick={() => navigate('/')}
								className={styles.cancelButton}
							>
								Отмена
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	)
}

export default TaskPage
