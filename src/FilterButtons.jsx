import {useDispatch} from "react-redux";
import {setFilterAC} from "./redux/actions.js";

export const FilterButtons = ({filter}) => {
    const dispatch = useDispatch();

    const handleClearFilter=()=>{
        dispatch(setFilterAC('all'))
    }
    const handleActiveTasksFilter=()=>{
        dispatch(setFilterAC('active'))
    }
    const handleDoneTasksFilter=()=>{
        dispatch(setFilterAC('done'))
    }

    return (
        <div className='filtered-buttons'>
            <button onClick={handleClearFilter} className={filter === 'all' ? 'active' : ''}>Все</button>
            <button onClick={handleActiveTasksFilter} className={filter === 'active' ? 'active' : ''}>Активные</button>
            <button onClick={handleDoneTasksFilter} className={filter === 'done' ? 'active' : ''}>Выполненные</button>
        </div>
    )
}