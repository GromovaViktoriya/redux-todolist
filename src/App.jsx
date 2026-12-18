import './app.css'
import {Routing} from "./Routing.jsx";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import {me} from "./api/API.js";
import {useStore} from "./flux/useStore.js";
import dispatcher from "./flux/dispatcher.js";
import {setIsAuthAC, setIsCheckingAuthAC, setUsernameAC} from "./flux/actions.js";

const hasToken = () => Boolean(localStorage.getItem('token'));

function App() {
    const username = useStore((state) => state.username);
    const isAuth = useStore((state) => state.isAuth);
    const isCheckingAuth = useStore((state) => state.isCheckingAuth);

    const [error, setError] = useState(null);
    const navigate = useNavigate();


    const getMe = async () => {
        try {
            const res = await me();
            setError(null);
            dispatcher.dispatch(setUsernameAC(res.name));
            dispatcher.dispatch(setIsAuthAC(true));
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                dispatcher.dispatch(setIsAuthAC(false));
                dispatcher.dispatch(setUsernameAC(''));

            } else {
                setError(err.message);
                dispatcher.dispatch(setIsAuthAC(true));
            }
        } finally {
            dispatcher.dispatch(setIsCheckingAuthAC(false));
        }
    };

    useEffect(() => {
        if (hasToken()) {
            getMe();
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        dispatcher.dispatch(setIsAuthAC(false));
        dispatcher.dispatch(setUsernameAC(''));
        setError(null);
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
