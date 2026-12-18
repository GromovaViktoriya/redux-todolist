import dispatcher from './dispatcher';

const hasToken = () => Boolean(localStorage.getItem('token'));
let state = {
    tasks: [],
    isLoading: true,
    error: null,
    isAuth: false,
    isCheckingAuth: hasToken(),
    username: '',
};

const listeners = new Set();

function reduce(state, action) {
    switch (action.type) {
        case 'CREATE_TASK':
            return {...state, tasks: [action.payload, ...state.tasks]};
        case 'DELETE_TASK':
            return {...state, tasks: state.tasks.filter((task) => task.id !== action.payload) };
        case 'UPDATE_TASK_TITLE':
            return {...state, tasks: state.tasks.map((task) => task.id === action.payload.id ? {...task, title: action.payload.title} : task) };
        case 'TOGGLE_TASK_STATUS':
            return {...state, tasks: state.tasks.map((task) => task.id === action.payload
                    ? {...task, completed: !task.completed}
                    : task) };
        case 'SET_TASKS':
            return {...state, tasks: action.payload};
        case 'DELETE_FINISHED_TASKS':
            return {...state, tasks: state.tasks.filter((task) => !action.payload.has(task.id))};
        case 'SET_ERROR':
            return {...state, error: action.payload};
        case 'SET_IS_LOADING':
            return {...state, isLoading: action.payload};
        case 'SET_IS_AUTH':
            return {...state, isAuth: action.payload};
        case 'SET_IS_CHECKING_AUTH':
            return {...state, isCheckingAuth: action.payload};
        case 'SET_USERNAME':
            return {...state, username: action.payload};
        default:
            return state;
    }
}

dispatcher.register((action) => {
    const nextState = reduce(state, action);
    if (nextState === state) return;
    state = nextState;
    listeners.forEach((listener) => listener());
});

export const store = {
    getState: () => state,
    subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
    },
};