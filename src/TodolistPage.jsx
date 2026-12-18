import {Header} from "./Header.jsx";
import {InputTaskForm} from "./InputTaskForm.jsx";
import {TasksList} from "./TasksList.jsx";
import {FilterButtons} from "./FilterButtons.jsx";
import {Footer} from "./Footer.jsx";
import {useTasksApi} from "./hooks/useTasksApi.js";
import {useSelector} from "react-redux";

export const TodolistPage = () => {
    const filter = useSelector(state => state.filter.filter);
    const {
        tasks,
        createTaskHandler,
        isLoading,
        error,
        deleteTaskHandler,
        deleteFinishedTasks,
        toggleTaskStatusHandler,
        updateTaskHandler,
    } = useTasksApi();

    const deleteTask = (id) => {
       void deleteTaskHandler(id)
    }

    const isDoneChecked = (id) => {
        void toggleTaskStatusHandler(id)
    }

    const editTask = (id, title) => {
       void updateTaskHandler(id, title)
    }

    const deleteFinishedTasksHandler = () => {
       void deleteFinishedTasks()
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "done") return task.completed;
        return true;
    });

    const activeTasksLength = tasks.filter(task => !task.completed).length

    return (
        <div className='container'>
            <Header title='Мой To-Do-list'/>
            <InputTaskForm createTaskHandler={createTaskHandler}/>
            {isLoading
                ? <p className='loading'>Загрузка...</p>
                : <TasksList tasks={filteredTasks}
                             deleteTask={deleteTask}
                             editTask={editTask}
                             isDoneChecked={isDoneChecked}
                />
            }
            {error && <p className='error-message'>{error}</p>}

            <FilterButtons filter={filter}/>
            <Footer taskLength={activeTasksLength}
                    deleteFinishedTasks={deleteFinishedTasksHandler}
            />
        </div>
    )
}