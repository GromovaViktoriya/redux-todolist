import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {
    createTaskThunk,
    deleteFinishedTasksThunk,
    deleteTaskThunk,
    fetchTasksThunk,
    toggleTaskStatusThunk,
    updateTaskThunk
} from "../redux/thunks.js";

export const useTasksApi = () => {
    const tasks = useSelector((state) => state.tasks.tasks);
    const isLoading = useSelector((state) => state.tasks.isLoading);
    const error = useSelector((state) => state.tasks.error);
    const dispatch = useDispatch();

    const fetchTasks = () => {
        dispatch(fetchTasksThunk());
    };

    useEffect(() => {
        fetchTasks();
    }, [])

    const createTaskHandler = (body) => {
       return dispatch(createTaskThunk(body))
    }

    const deleteTaskHandler = (id) => {
        return dispatch(deleteTaskThunk(id))
    }

    const updateTaskHandler = (id, title) => {
        return dispatch(updateTaskThunk(id, title))
    }

    const toggleTaskStatusHandler = (id) => {
        return dispatch(toggleTaskStatusThunk(id))
    }

    const deleteFinishedTasks = () => {
        return dispatch(deleteFinishedTasksThunk())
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