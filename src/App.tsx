import './App.css'
import {useState} from 'react'
import {v1} from 'uuid'
import {TodolistItem} from './TodolistItem'
import {FilterValues, Task, TasksStateType, TodolistType} from "./types.ts";
import {CreateItemForm} from "./CreateItemForm.tsx";


export const App = () => {

    const todolistId_1 = v1()
    const todolistId_2 = v1()

    const [todolists, setTodolists] = useState<TodolistType[]>([
        {id: todolistId_1, title: "what to learn", filter: "all"},
        {id: todolistId_2, title: "what to buy", filter: "all"}
    ])

    const [tasks, setTasks] = useState<TasksStateType>({
        [todolistId_1]:
            [{id: v1(), title: 'HTML&CSS', isDone: true},
                {id: v1(), title: 'JS', isDone: true},
                {id: v1(), title: 'ReactJS', isDone: false}],
        [todolistId_2]:
            [{id: v1(), title: 'CHIPS', isDone: true},
                {id: v1(), title: 'WATER', isDone: true},
                {id: v1(), title: 'JUICE', isDone: false}]
    })

    const deleteTask = (taskId: Task["id"], todolistId: TodolistType["id"]) => {
        const nextState: TasksStateType = {
            ...tasks,
            [todolistId]: tasks[todolistId].filter(t => t.id !== taskId)
        }
        setTasks(nextState)
    }

    const changeFilter = (filter: FilterValues, todolistId: TodolistType["id"]) => {
        const nextState: TodolistType[] = todolists.map(t => t.id === todolistId ? {...t, filter} : t)

        setTodolists(nextState)
    }

    const getFilteredTasks = (tasks: Task[], filter: FilterValues) => {
        let filteredTasks = tasks
        if (filter === 'active') {
            filteredTasks = tasks.filter(t => !t.isDone)
        }
        if (filter === 'completed') {
            filteredTasks = tasks.filter(t => t.isDone)

        }
        return filteredTasks
    }

    const createTask = (title: string, todolistId: TodolistType["id"]) => {
        const newTask: Task = {id: v1(), title, isDone: false}
        const newTasks: TasksStateType = {
            ...tasks,
            [todolistId]: [...tasks[todolistId], newTask]
        }
        setTasks(newTasks)
    }

    const changeTaskStatus = (taskId: string, isDone: boolean, todolistId: TodolistType["id"]) => {
        const newState = {
            ...tasks,
            [todolistId]: tasks[todolistId].map(t => t.id === taskId ? {...t, isDone} : t)
        }
        setTasks(newState)
    }

    const changeTaskTitle = (taskId: string, title: Task["title"], todolistId: TodolistType["id"]) => {
        console.log(title+ ' app')
        const newState = {
            ...tasks,
            [todolistId]: tasks[todolistId].map(t => t.id === taskId ? {...t, title} : t)
        }
        setTasks(newState)
    }

    const deleteTodolist = (todoListId: TodolistType["id"]) => {
        const newState: TodolistType[] = todolists.filter(t => t.id !== todoListId)
        setTodolists(newState)

        const newTasksState = {...tasks}
        delete newTasksState[todoListId]
        setTasks(newTasksState)
    }

    const createTodolist = (title: TodolistType["title"]) => {
        const todolistId = v1()
        const newTodolist: TodolistType = {
            id: todolistId,
            title: title,
            filter: "all"
        }
        const newState: TodolistType[] = [...todolists, newTodolist]
        setTodolists(newState)
        const newTasksState: TasksStateType = {...tasks, [todolistId]: []}
        setTasks(newTasksState)
    }

    const changeTodolistTitle = (id: TodolistType["id"], title: TodolistType["title"]) => {
        const newState: TodolistType[] = todolists.map(tl => tl.id === id ? {...tl, title} : tl)
        setTodolists(newState)
    }

    const todolistElements = todolists.map(t => {
        return (
            <TodolistItem key={t.id}
                          id={t.id}
                          title={t.title}
                          tasks={getFilteredTasks(tasks[t.id], t.filter)}
                          deleteTask={deleteTask}
                          deleteTodolist={deleteTodolist}
                          changeFilter={changeFilter}
                          createTask={createTask}
                          changeTaskStatus={changeTaskStatus}
                          filter={t.filter}
                          changeTaskTitle={changeTaskTitle}
                          changeTodolistTitle={changeTodolistTitle}
            />
        )
    })


    return (
        <div className="app">
            <CreateItemForm createItem={createTodolist} maxTitleLength={10}/>
            {todolistElements}
        </div>
    )
}
