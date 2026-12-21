const hasToken = () => Boolean(localStorage.getItem('token'));

const initialValueTasks = {
    tasks: [],
    isLoading: false,
    error: null,
};

const initialValueAuth = {
    isAuth: false,
    isCheckingAuth: hasToken(),
    username: '',
    isLoading: false,
    error: null
}

const initialValueFilters = {
    filter: 'all',
}

export const tasksReducer = (state = initialValueTasks, action) => {
    switch (action.type) {
        case 'CREATE_TASK':
            return {...state, tasks: [action.payload, ...state.tasks]};
        case 'DELETE_TASK':
            return {...state, tasks: state.tasks.filter((task) => task.id !== action.payload)};
        case 'UPDATE_TASK_TITLE':
            return {
                ...state,
                tasks: state.tasks.map((task) => task.id === action.payload.id
                    ? {...task, title: action.payload.title}
                    : task)
            };
        case 'TOGGLE_TASK_STATUS':
            return {
                ...state, tasks: state.tasks.map((task) => task.id === action.payload
                    ? {...task, completed: !task.completed}
                    : task)
            };
        case 'DELETE_FINISHED_TASKS':
            return {...state, tasks: state.tasks.filter((task) => !action.payload.includes(task.id))};

        case 'FETCH_START':
            return {...state, isLoading: true, error: null};
        case 'FETCH_SUCCESS':
            return {...state, isLoading: false, tasks: action.payload};
        case 'SET_ERROR':
            return {...state, isLoading: false, error: action.payload};
        default:
            return state;
    }
}

export const authReducer = (state = initialValueAuth, action) => {
    switch (action.type) {
        case 'SET_IS_AUTH':
            return {...state, isAuth: action.payload};
        case 'SET_IS_CHECKING_AUTH':
            return {...state, isCheckingAuth: action.payload};
        case 'SET_USERNAME':
            return {...state, username: action.payload};
        case 'SET_AUTH_ERROR':
            return {...state, error: action.payload};
        case 'SET_AUTH_IS_LOADING':
            return {...state, isLoading: action.payload};
        default:
            return state;
    }
}

export const filterReducer = (state = initialValueFilters, action) => {
    switch (action.type) {
        case 'SET_FILTER':
            return {...state, filter: action.payload};
        default:
            return state;
    }
}