import {Link, useNavigate} from "react-router";
import {Title} from "./Title.jsx";
import {useDispatch, useSelector} from "react-redux";
import {handleSubmitThunk} from "./redux/thunks.js";
import {login} from "./api/API.js";

export const LoginPage = ({onAuthSuccess}) => {
    const isLoading = useSelector((state) => state.auth.isLoading);
    const error = useSelector((state) => state.auth.error);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);
        dispatch(handleSubmitThunk(data, onAuthSuccess, navigate, login));
    }

    return (
        <div className='container'>
            <Title title='Вход'/>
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