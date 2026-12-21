import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect} from "react";
import {useNavigate} from "react-router";
import {useDispatch, useSelector} from "react-redux";
import {fetchTasksThunk, getMeThunk, handleLogoutThunk} from "./redux/thunks.js";

const hasToken = () => Boolean(localStorage.getItem('token'));

function App() {
    const username = useSelector((state) => state.auth.username);
    const isAuth = useSelector((state) => state.auth.isAuth);
    const isCheckingAuth = useSelector((state) => state.auth.isCheckingAuth);
    const error = useSelector((state) => state.auth.error);
    const dispatch = useDispatch();

    const navigate = useNavigate();

    const getMe = () => {
        dispatch(getMeThunk());
    };

    useEffect(() => {
        if (hasToken()) {
            getMe();
        }
    }, []);

    const handleLogout = () => {
        dispatch(handleLogoutThunk())
        navigate('/login');
    }

    const handleFetchTasks = () => {
        dispatch(fetchTasksThunk())
    }

    if (isCheckingAuth) {
        return <p className='loading'>Проверка авторизации...</p>;
    }

    return (
        <div className='app'>
            <header className='app-header'>
                {isAuth && <button onClick={handleLogout}>Выйти из аккаунта</button>}
                {isAuth && <button onClick={handleFetchTasks}>Загрузить данные</button>}
            </header>
            {isAuth && username && <p>Добро пожаловать, {username}!</p>}
            {error && <p className='error-message'>{error}</p>}
            <Routing isAuth={isAuth} onAuthSuccess={getMe}/>
        </div>
    )
}

export default App
