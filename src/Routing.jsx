import {Navigate, Route, Routes} from "react-router";
import {TodolistPage} from "./TodolistPage.jsx";
import {LoginPage} from "./LoginPage.jsx";
import {AuthPage} from "./AuthPage.jsx";

export const Routing = ({isAuth, onAuthSuccess}) => {
    return (
        <Routes>
            <Route
                path="/login"
                element={
                    isAuth
                        ? <Navigate to="/todolist" replace/>
                        : <LoginPage onAuthSuccess={onAuthSuccess}/>
                }
            />
            <Route
                path="/"
                element={
                    isAuth
                        ? <Navigate to="/todolist" replace/>
                        : <AuthPage onAuthSuccess={onAuthSuccess}/>
                }
            />
            <Route
                path="/todolist"
                element={
                    isAuth
                        ? <TodolistPage/>
                        : <Navigate to="/login" replace/>
                }
            />
            <Route
                path="*"
                element={<Navigate to={isAuth ? "/todolist" : "/login"} replace/>}
            />
        </Routes>
    )
}
