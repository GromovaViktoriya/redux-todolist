import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect} from "react";
import {useNavigate} from "react-router";
import {me} from "./api/API.js";
import {setIsAuthAC, setIsCheckingAuthAC, setUsernameAC, setAuthErrorAC} from "./redux/actions.js";
import {useDispatch, useSelector} from "react-redux";

const hasToken = () => Boolean(localStorage.getItem('token'));

function App() {
    const username = useSelector((state) => state.auth.username);
    const isAuth = useSelector((state) => state.auth.isAuth);
    const isCheckingAuth = useSelector((state) => state.auth.isCheckingAuth);
    const error =  useSelector((state) => state.auth.error);
    const dispatch = useDispatch();

    const navigate = useNavigate();

    const getMe = async () => {
        try {
            const res = await me();
            dispatch(setAuthErrorAC(null));
            dispatch(setUsernameAC(res.name));
            dispatch(setIsAuthAC(true));
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                dispatch(setIsAuthAC(false));
                dispatch(setUsernameAC(''));

            } else {
                dispatch(setAuthErrorAC(err.message));
                dispatch(setIsAuthAC(true));
            }
        } finally {
            dispatch(setIsCheckingAuthAC(false));
        }
    };

    useEffect(() => {
        if (hasToken()) {
            getMe();
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        dispatch(setIsAuthAC(false));
        dispatch(setUsernameAC(''));
        dispatch(setAuthErrorAC(null));
        navigate('/login');
    }

    if (isCheckingAuth) {
        return <p className='loading'>Проверка авторизации...</p>;
    }

    return (
        <div className='app'>
            <header className='app-header'>
                {isAuth && <button onClick={handleLogout}>Выйти из аккаунта</button>}
            </header>
            {isAuth && username && <p>Добро пожаловать, {username}!</p>}
            {error && <p className='error-message'>{error}</p>}
            <Routing isAuth={isAuth} onAuthSuccess={getMe}/>
        </div>
    )
}

export default App
