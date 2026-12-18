export const createTaskAC = (task) => ({ type: 'CREATE_TASK', payload: task });
export const deleteTaskAC = (id) => ({ type: 'DELETE_TASK' , payload: id });
export const updateTaskAC = ({id, title}) => ({ type: 'UPDATE_TASK_TITLE', payload: {id, title} });
export const toggleTaskStatusAC = (id) => ({ type: 'TOGGLE_TASK_STATUS', payload: id });

export const setTasksAC = (tasks) => ({ type: 'SET_TASKS', payload: tasks });
export const deleteFinishedTasksAC = (deletedIds) => ({ type: 'DELETE_FINISHED_TASKS', payload: deletedIds });
export const setErrorAC = (error) => ({ type: 'SET_ERROR', payload: error });
export const setIsLoadingAC = (isLoading) => ({ type: 'SET_IS_LOADING', payload: isLoading });

export const setIsAuthAC = (isAuth) => ({ type: 'SET_IS_AUTH', payload: isAuth });
export const setIsCheckingAuthAC = (hasToken) => ({ type: 'SET_IS_CHECKING_AUTH', payload: hasToken });
export const setUsernameAC = (username) => ({ type: 'SET_USERNAME', payload: username });
export const setAuthErrorAC = (error) => ({ type: 'SET_AUTH_ERROR', payload: error });
export const setAuthIsLoadingAC = (isLoading) => ({ type: 'SET_AUTH_IS_LOADING', payload: isLoading });

export const setFilterAC = (filter) => ({ type: 'SET_FILTER', payload: filter });