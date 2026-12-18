import {Task} from "./Task.jsx";

export const TasksList = ({tasks, deleteTask, editTask, isDoneChecked}) => {
    return (
        <div className='tasks-list'>
            {tasks.length === 0
                ? <p> Задач нет, создайте первую задачу!</p>
                : tasks.map((task) => {
                    return (
                        <Task key={task.id}
                              task={task}
                              deleteTask={deleteTask}
                              editTask={editTask}
                              isDoneChecked={isDoneChecked}
                        />
                    )
                })
            }
        </div>
    )
}