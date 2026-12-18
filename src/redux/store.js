import {combineReducers, legacy_createStore} from "redux";
import {authReducer, filterReducer, tasksReducer} from "./reducers.js";

const store = legacy_createStore(
    combineReducers({
        tasks: tasksReducer,
        auth: authReducer,
        filter: filterReducer,
    })
);

export default store;