import {useEffect} from "react";

import {useStore} from "../flux/useStore.js";
import dispatcher from "../flux/dispatcher.js";
import {
    createTaskAC,
    deleteTaskAC,
    setErrorAC,
    setIsLoadingAC,
    setTasksAC,
    toggleTaskStatusAC,
    updateTaskAC,
    deleteFinishedTasksAC
} from "../flux/actions.js";
import {createTask, deleteTask, getTasks, toggleTaskStatus, updateTask} from "../api/API.js";

export const useTasksApi = () => {
    const tasks = useStore((state) => state.tasks);
    const isLoading = useStore((state) => state.isLoading);
    const error =  useStore((state) => state.error);


    const handleTasksLoaded = (res) => {
        dispatcher.dispatch(setErrorAC(null))
        dispatcher.dispatch(setTasksAC(res.data))
    }

    const handleTasksError = (error) => {
        dispatcher.dispatch(setErrorAC(error.message))
    }

    const finishLoading = () => dispatcher.dispatch(setIsLoadingAC(false))

    const fetchTasks = () => getTasks().then(handleTasksLoaded, handleTasksError).finally(finishLoading)

    useEffect(() => {
        getTasks().then(handleTasksLoaded, handleTasksError).finally(finishLoading)
    }, [])

    const createTaskHandler = async (body) => {
        try {
            dispatcher.dispatch(setErrorAC(null))
            const res = await createTask(body)
            dispatcher.dispatch(createTaskAC(res))
            return true
        } catch (error) {
            dispatcher.dispatch(setErrorAC(error.message))
            return false
        }
    }

    const deleteTaskHandler = async (id) => {
        try {
            dispatcher.dispatch(setErrorAC(null))
            await deleteTask(id)
            dispatcher.dispatch(deleteTaskAC(id))

        } catch (error) {
            dispatcher.dispatch(setErrorAC(error.message))
        }
    }

    const updateTaskHandler = async (id, title) => {
        try {
            dispatcher.dispatch(setErrorAC(null))
            await updateTask(id, {title})
            dispatcher.dispatch(updateTaskAC({id, title}))
        } catch (error) {
            dispatcher.dispatch(setErrorAC(error.message))
        }
    }

    const toggleTaskStatusHandler = async (id) => {
        try {
            dispatcher.dispatch(setErrorAC(null))
            await toggleTaskStatus(id)
            dispatcher.dispatch(toggleTaskStatusAC(id))
        } catch (error) {
            dispatcher.dispatch(setErrorAC(error.message))
        }
    }

    const deleteFinishedTasks = async () => {
        const tasksToDelete = tasks.filter((task) => task.completed)
        if (tasksToDelete.length === 0) {
            return
        }
        dispatcher.dispatch(setErrorAC(null))
        const results = await Promise.allSettled(tasksToDelete.map(task => deleteTask(task.id)))
        const deletedIds = new Set(
            tasksToDelete
                .filter((_, i) => results[i].status === 'fulfilled')
                .map(task => task.id)
        )
        dispatcher.dispatch(deleteFinishedTasksAC(deletedIds))

        const failed = results.find(result => result.status === 'rejected')
        if (failed) {
            dispatcher.dispatch(setErrorAC(failed.reason?.message ?? 'Не удалось удалить часть задач'))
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