/** Una tarea tal como la usa la aplicación */
export interface Task {
  id: string
  /** uid del dueño: filtra las consultas y protege los datos en las reglas */
  userId: string
  title: string
  description: string
  completed: boolean
  createdAt: Date
  updatedAt: Date
}

/** Lo único que escribe la persona usuaria al crear o editar */
export type TaskInput = Pick<Task, 'title' | 'description'>

export const TASK_TITLE_MAX_LENGTH = 100
export const TASK_DESCRIPTION_MAX_LENGTH = 500
