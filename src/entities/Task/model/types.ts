export interface Task {
	id: string
	text: string
	completed: boolean
	order: number
	createdAt?: string
}

export interface TaskFormValues {
	text: string
}
