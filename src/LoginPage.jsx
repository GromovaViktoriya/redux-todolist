import {Link, useNavigate} from "react-router";
import {login} from "./api/API.js";
import {Header} from "./Header.jsx";
import {useState} from "react";

export const LoginPage = ({onAuthSuccess}) => {
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);
        try {
            setError(null);
            setIsLoading(true);
            const res = await login(data)
            localStorage.setItem("token", res.access_token);
            await onAuthSuccess();
            navigate('/todolist', { replace: true });
        } catch (error) {
            setError(error.message);
        }
        finally {
            setIsLoading(false);
        }
    }

    return (
        <div className='container'>
            <Header title='Вход'/>
            <form className='form' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor="email">E-mail</label>
                    <input className='form-input' id='email' type="email" name='email'/>
                </div>
                <div className='form-group'>
                    <label htmlFor="password">Пароль</label>
                    <input className='form-input' id='password' type="password" name='password'/>
                </div>
                <button type='submit' disabled={isLoading}>Войти</button>
                {isLoading && <p>Загрузка...</p>}
                {error && <p className='error-message'>{error}</p>}
                <Link to='/'>Зарегистрироваться</Link>
            </form>
        </div>
    )
}