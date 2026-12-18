import {useEffect} from "react";
import {createTask, deleteTask, getTasks, toggleTaskStatus, updateTask} from "../api/API.js";
import {useDispatch, useSelector} from "react-redux";
import {
    createTaskAC,
    deleteTaskAC,
    setErrorAC,
    setIsLoadingAC,
    setTasksAC,
    toggleTaskStatusAC,
    updateTaskAC,
    deleteFinishedTasksAC
} from "../redux/actions.js";

export const useTasksApi = () => {
    const tasks = useSelector((state) => state.tasks.tasks);
    const isLoading = useSelector((state) => state.tasks.isLoading);
    const error =  useSelector((state) => state.tasks.error);
    const dispatch = useDispatch();


    const handleTasksLoaded = (res) => {
       dispatch(setErrorAC(null))
        dispatch(setTasksAC(res.data))
    }

    const handleTasksError = (error) => {
        dispatch(setErrorAC(error.message))
    }

    const finishLoading = () => dispatch(setIsLoadingAC(false))

    const fetchTasks = () => getTasks().then(handleTasksLoaded, handleTasksError).finally(finishLoading)

    useEffect(() => {
        getTasks().then(handleTasksLoaded, handleTasksError).finally(finishLoading)
    }, [])

    const createTaskHandler = async (body) => {
        try {
            dispatch(setErrorAC(null))
            const res = await createTask(body)
            dispatch(createTaskAC(res))
            return true
        } catch (error) {
            dispatch(setErrorAC(error.message))
            return false
        }
    }

    const deleteTaskHandler = async (id) => {
        try {
            dispatch(setErrorAC(null))
            await deleteTask(id)
           dispatch(deleteTaskAC(id))

        } catch (error) {
            dispatch(setErrorAC(error.message))
        }
    }

    const updateTaskHandler = async (id, title) => {
        try {
            dispatch(setErrorAC(null))
            await updateTask(id, {title})
            dispatch(updateTaskAC({id, title}))
        } catch (error) {
            dispatch(setErrorAC(error.message))
        }
    }

    const toggleTaskStatusHandler = async (id) => {
        try {
            dispatch(setErrorAC(null))
            await toggleTaskStatus(id)
            dispatch(toggleTaskStatusAC(id))
        } catch (error) {
            dispatch(setErrorAC(error.message))
        }
    }

    const deleteFinishedTasks = async () => {
        const tasksToDelete = tasks.filter((task) => task.completed)
        if (tasksToDelete.length === 0) {
            return
        }
        dispatch(setErrorAC(null))
        const results = await Promise.allSettled(tasksToDelete.map(task => deleteTask(task.id)))
        const deletedIds = new Set(
            tasksToDelete
                .filter((_, i) => results[i].status === 'fulfilled')
                .map(task => task.id)
        )
        dispatch(deleteFinishedTasksAC(deletedIds))

        const failed = results.find(result => result.status === 'rejected')
        if (failed) {
           dispatch(setErrorAC(failed.reason?.message ?? 'Не удалось удалить часть задач'))
        }
    }


    return {
        tasks,
        deleteFinishedTasks,
        fetchTasks,
        createTaskHandler,
        deleteTaskHandler,
        toggleTaskStatusHandler,
        updateTaskHandler,
        isLoading,
        error
    }
}