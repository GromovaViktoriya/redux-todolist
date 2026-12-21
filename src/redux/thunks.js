import {
    createTaskAC,
    deleteFinishedTasksAC,
    deleteTaskAC,
    fetchStartAC,
    fetchSuccessAC,
    setAuthErrorAC,
    setAuthIsLoadingAC,
    setErrorAC,
    setFilterAC,
    setIsAuthAC,
    setIsCheckingAuthAC,
    setUsernameAC,
    toggleTaskStatusAC,
    updateTaskAC
} from "./actions.js";
import {createTask, deleteTask, getTasks, me, toggleTaskStatus, updateTask} from "../api/API.js";

export const fetchTasksThunk = () => {
    return async (dispatch) => {
        dispatch(fetchStartAC());

        try {
            const data = await getTasks();
            dispatch(fetchSuccessAC(data.data));
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            dispatch(setErrorAC(message));
        }
    };
};

export const createTaskThunk = (body) => {
    return async (dispatch) => {
        try {
            dispatch(setErrorAC(null))
            const res = await createTask(body)
            dispatch(createTaskAC(res))
            return true
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            dispatch(setErrorAC(message));
        }
    }
}

export const deleteTaskThunk = (id) => {
    return async (dispatch) => {
        try {
            dispatch(setErrorAC(null))
            await deleteTask(id)
            dispatch(deleteTaskAC(id))

        } catch (error) {
            const message = error.response?.data?.message || error.message;
            dispatch(setErrorAC(message));
        }
    }
}

export const updateTaskThunk = (id, title) => {
    return async (dispatch) => {
        try {
            dispatch(setErrorAC(null))
            await updateTask(id, {title})
            dispatch(updateTaskAC({id, title}))
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            dispatch(setErrorAC(message));
        }
    }
}

export const toggleTaskStatusThunk = (id) => {
    return async (dispatch) => {
        try {
            dispatch(setErrorAC(null))
            await toggleTaskStatus(id)
            dispatch(toggleTaskStatusAC(id))
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            dispatch(setErrorAC(message));
        }
    }
}

export const deleteFinishedTasksThunk = () => {
    return async (dispatch, getState) => {
        const tasks = getState().tasks.tasks;
        const tasksToDelete = tasks.filter((task) => task.completed)
        if (tasksToDelete.length === 0) {
            return
        }
        dispatch(setErrorAC(null))
        const results = await Promise.allSettled(tasksToDelete.map(task => deleteTask(task.id)))
        const deletedIds = tasksToDelete
            .filter((_, i) => results[i].status === 'fulfilled')
            .map((task) => task.id);
        dispatch(deleteFinishedTasksAC(deletedIds))

        const failed = results.find(result => result.status === 'rejected')
        if (failed) {
            const message = failed.reason?.response?.data?.message || failed.reason?.message || 'Не удалось удалить часть задач';
            dispatch(setErrorAC(message));
        }
    }
}

export const handleLogoutThunk = () => {
    return (dispatch) => {
        localStorage.removeItem('token');
        dispatch(setIsAuthAC(false));
        dispatch(setUsernameAC(''));
        dispatch(setAuthErrorAC(null));
    }
}

export const getMeThunk = () => {
 return async (dispatch) => {
     try {
         const res = await me();
         dispatch(setAuthErrorAC(null));
         dispatch(setUsernameAC(res.name));
         dispatch(setIsAuthAC(true));
     } catch (err) {
         if (err.response?.status === 401) {
             localStorage.removeItem('token');
             dispatch(setIsAuthAC(false));
             dispatch(setUsernameAC(''));

         } else {
             const message = err.response?.data?.message || err.message;
             dispatch(setAuthErrorAC(message));
             dispatch(setIsAuthAC(true));
         }
     } finally {
         dispatch(setIsCheckingAuthAC(false));
     }
 }
}

export const handleSubmitThunk = (data, onAuthSuccess, navigate, apiCall) => {
    return async (dispatch) => {
        try {
            dispatch(setAuthErrorAC(null));
            dispatch(setAuthIsLoadingAC(true));
            const res = await apiCall(data)
            localStorage.setItem("token", res.access_token);
            await onAuthSuccess();
            navigate('/todolist', { replace: true });
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            dispatch(setAuthErrorAC(message));
        }
        finally {
            dispatch(setAuthIsLoadingAC(false));
        }
    }
}

export const setFilterThunk = (filter) => {
    return (dispatch) => {
        dispatch(setFilterAC(filter))
    }
}