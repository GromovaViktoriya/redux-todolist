import {useState} from "react";

export const Task = ({task, deleteTask, editTask, isDoneChecked}) => {
    const [isEdited, setIsEdited] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    const handleDelete = () => {
        deleteTask(task.id)
    }

    const handleSave = () => {
        if (newTitle.trim() !== '') {
            editTask(task.id, newTitle)
        } else {
            setNewTitle(task.title);
        }
        setIsEdited(false);
    }

    const handleIsDone = () => {
        isDoneChecked(task.id)
    }

    const handleNewTitle = (e) => {
        setNewTitle(e.target.value)
    }

    const openEdit = () => {
        setNewTitle(task.title);
        setIsEdited(true);
    }

    const handleCancel = () => {
        setNewTitle(task.title);
        setIsEdited(false);
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleSave();
        if (e.key === "Escape") handleCancel();
    }

        return (
            <div className='task'>
                <div className={'taskCheckBlock'}>
                    <input type='checkbox' checked={task.completed} onChange={handleIsDone}/>
                    {isEdited
                        ? <input type="text" value={newTitle} className='input-text' onChange={handleNewTitle}
                                 onKeyDown={handleKeyDown} onBlur={handleCancel} autoFocus/>
                        : <p className={`task-title ${task.completed ? 'checked' : ''}`}
                             onDoubleClick={openEdit}>{task.title}</p>
                    }
                </div>
                {isEdited
                    ? <button className='taskBtn'
                              onClick={handleSave}
                              onMouseDown={(e) => e.preventDefault()}>Save</button>
                    : <button className='taskBtn' onClick={openEdit}>✏️</button>
                }
                <button className='taskBtn' onClick={handleDelete}>🗑️</button>
            </div>
        )
}