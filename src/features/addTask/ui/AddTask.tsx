import React from 'react'
import { useForm } from 'react-hook-form'
import { TaskFormValues } from '../../../entities/Task/model/types'
import { useAddTaskMutation } from '../../../shared/api/tasksApi'
import styles from './AddTask.module.scss'

const AddTask: React.FC = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<TaskFormValues>()
	const [addTask, { isLoading }] = useAddTaskMutation()

	const onSubmit = async (data: TaskFormValues) => {
		await addTask({ text: data.text, completed: false, order: 0 })
		reset() // Clear the form after successful submission
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
			<div className={styles.inputGroup}>
				<input
					{...register('text', {
						required: 'Текст задачи обязателен',
						minLength: {
							value: 1,
							message: 'Текст задачи не может быть пустым',
						},
					})}
					placeholder='Введите новую задачу...'
					className={styles.input}
				/>
				{errors.text && (
					<span className={styles.error}>{errors.text.message}</span>
				)}
			</div>
			<button type='submit' disabled={isLoading} className={styles.button}>
				{isLoading ? 'Добавление...' : 'Добавить'}
			</button>
		</form>
	)
}

export default AddTask
