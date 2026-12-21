import {applyMiddleware, combineReducers, createStore} from "redux";
import {authReducer, filterReducer, tasksReducer} from "./reducers.js";
import {thunk} from "redux-thunk";

const rootReducer = combineReducers({
    tasks: tasksReducer,
    auth: authReducer,
    filter: filterReducer,
})

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;