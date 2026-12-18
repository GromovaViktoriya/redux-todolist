import {Link, useNavigate} from "react-router";
import {Header} from "./Header.jsx";
import {useState} from "react";
import {register} from "./api/API.js";

export const AuthPage = ({onAuthSuccess}) => {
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
            const res = await register(data)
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