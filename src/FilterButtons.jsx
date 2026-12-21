import {useDispatch} from "react-redux";
import {setFilterThunk} from "./redux/thunks.js";

export const FilterButtons = ({filter}) => {
    const dispatch = useDispatch();

    const handleClearFilter=()=>{
        dispatch(setFilterThunk('all'))
    }
    const handleActiveTasksFilter=()=>{
        dispatch(setFilterThunk('active'))
    }
    const handleDoneTasksFilter=()=>{
        dispatch(setFilterThunk('done'))
    }

    return (
        <div className='filtered-buttons'>
            <button onClick={handleClearFilter} className={filter === 'all' ? 'active' : ''}>Все</button>
            <button onClick={handleActiveTasksFilter} className={filter === 'active' ? 'active' : ''}>Активные</button>
            <button onClick={handleDoneTasksFilter} className={filter === 'done' ? 'active' : ''}>Выполненные</button>
        </div>
    )
}