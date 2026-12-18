import {Link, useNavigate} from "react-router";
import {Header} from "./Header.jsx";
import {register} from "./api/API.js";
import {useDispatch, useSelector} from "react-redux";
import {setAuthErrorAC, setAuthIsLoadingAC} from "./redux/actions.js";

export const AuthPage = ({onAuthSuccess}) => {
    const isLoading = useSelector((state) => state.auth.isLoading);
    const error =  useSelector((state) => state.auth.error);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);
        try {
            dispatch(setAuthErrorAC(null));
            dispatch(setAuthIsLoadingAC(true));
            const res = await register(data)
            localStorage.setItem("token", res.access_token);
            await onAuthSuccess();
            navigate('/todolist', { replace: true });

        } catch (error) {
            dispatch(setAuthErrorAC(error.message));
        }
        finally {
            dispatch(setAuthIsLoadingAC(false));
        }
    }

    return (
        <div className='container'>
            <Header title='Регистрация'/>
            <form className='form' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor="email">E-mail</label>
                    <input className='form-input' id='email' type="email" name='email'/>
                </div>
                <div className='form-group'>
                    <label htmlFor="password">Пароль</label>
                    <input className='form-input' id='password' type="password" name='password'/>
                </div>
                <div className='form-group'>
                    <label htmlFor="name">Имя:</label>
                    <input className='form-input' id='name' type="text" name='name'/>
                </div>
                <button type='submit'
                        disabled={isLoading}>Зарегистрироваться</button>
                {error && <p className='error-message'>{error}</p>}
                {isLoading && <p>Загрузка...</p>}
                <Link to='/login'>Есть аккаунт? Войти</Link>
            </form>
        </div>
    )
}