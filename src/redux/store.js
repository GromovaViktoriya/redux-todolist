import {combineReducers, legacy_createStore} from "redux";
import {authReducer, tasksReducer} from "./reducers.js";

const store = legacy_createStore(
    combineReducers({
    tasks: tasksReducer,
    auth: authReducer,
})
);

export default store;