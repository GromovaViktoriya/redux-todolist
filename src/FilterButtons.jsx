export const FilterButtons = ({filter, setFilter}) => {

    const handleClearFilter=()=>{
        setFilter('all')
    }
    const handleActiveTasksFilter=()=>{
        setFilter('active')
    }
    const handleDoneTasksFilter=()=>{
        setFilter('done')
    }

    return (
        <div className='filtered-buttons'>
            <button onClick={handleClearFilter} className={filter === 'all' ? 'active' : ''}>Все</button>
            <button onClick={handleActiveTasksFilter} className={filter === 'active' ? 'active' : ''}>Активные</button>
            <button onClick={handleDoneTasksFilter} className={filter === 'done' ? 'active' : ''}>Выполненные</button>
        </div>
    )
}