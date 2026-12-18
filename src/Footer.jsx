export const Footer = ({taskLength, deleteFinishedTasks}) => {

    const handleDeleteFinishedTasks = () => {
        deleteFinishedTasks()
    }

    return (
        <div className='footer'>
            <p>Осталось дел: {taskLength}</p>
            <button onClick={handleDeleteFinishedTasks}>Очистить выполненные</button>
        </div>
    )
}