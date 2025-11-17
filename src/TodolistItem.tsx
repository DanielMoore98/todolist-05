import {type ChangeEvent} from 'react'
import {Button} from './Button'
import {FilterValues, Task, TodolistType} from "./types.ts";
import {CreateItemForm} from "./CreateItemForm.tsx";
import {EditableSpan} from "./EditableSpan.tsx";

type Props = {
    id: TodolistType["id"]
    title: string
    tasks: Task[]
    deleteTask: (taskId: Task["id"], todolistId: TodolistType["id"]) => void
    deleteTodolist : (todoListId: TodolistType["id"]) => void
    changeFilter: (filter: FilterValues, todolistId: TodolistType["id"]) => void
    createTask: (title: string, todolistId: TodolistType["id"]) => void
    changeTaskStatus: (taskId: string, isDone: boolean, todolistId: TodolistType["id"]) => void
    filter: FilterValues
    changeTaskTitle: (taskId: string, title: Task["title"], todolistId: TodolistType["id"]) => void
    changeTodolistTitle : (id: TodolistType["id"], title: TodolistType["title"]) => void
}

export const TodolistItem = (props: Props) => {
    const {
        id,
        title,
        tasks,
        deleteTask,
        deleteTodolist,
        changeFilter,
        createTask,
        changeTaskStatus,
        changeTaskTitle,
        filter,
        changeTodolistTitle,
    } = props


    const createTaskHandler = (title: Task["title"]) => {
        createTask(title, id)
    }

    const deleteTodolistHandler = () => {
        deleteTodolist(id)
    }

    const changeTodolistTitleHandler = (title: string) => changeTodolistTitle(id, title)
    return (
        <div>
            <h3>
                <EditableSpan title={title} changeTitle={changeTodolistTitleHandler}/>
                <Button title={"x"} onClick={deleteTodolistHandler}/>
            </h3>
            <CreateItemForm createItem={createTaskHandler} maxTitleLength={10} />
            {tasks.length === 0 ? (
                <p>Тасок нет</p>
            ) : (
                <ul>
                    {tasks.map(task => {
                        const deleteTaskHandler = () => {
                            deleteTask(task.id, id)
                        }

                        const changeTaskStatusHandler = (e: ChangeEvent<HTMLInputElement>) => {
                            const newStatusValue = e.currentTarget.checked
                            changeTaskStatus(task.id, newStatusValue, id)
                        }

                        const changeTaskTitleHandler = (title: Task["title"]) => {
                            console.log(title+ ' todolist')
                            changeTaskTitle(task.id, title, id)
                        }
                        return (
                            <li key={task.id} className={task.isDone ? 'is-done' : ''}>
                                <input type="checkbox" checked={task.isDone}
                                       onChange={changeTaskStatusHandler}/>
                                <EditableSpan title={task.title} changeTitle={changeTaskTitleHandler} />
                                <Button title={'x'} onClick={deleteTaskHandler} />
                            </li>
                        )
                    })}
                </ul>
            )}
            <div>
                <Button className={filter === 'all' ? 'active-filter' : ''}
                        title={'All'}
                        onClick={() => changeFilter('all', id)}/>
                <Button className={filter === 'active' ? 'active-filter' : ''}
                        title={'Active'}
                        onClick={() => changeFilter('active', id)}/>
                <Button className={filter === 'completed' ? 'active-filter' : ''}
                        title={'Completed'}
                        onClick={() => changeFilter('completed', id)}/>
            </div>
        </div>
    )
}
