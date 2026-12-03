import { useForm } from 'react-hook-form';
import { login } from '../api/auth';

function Login({ onLogin }) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();


    const onSubmit = async (data) => {
        try {
            await login(data.username, data.password);
            onLogin()
        } catch (error) {
            console.log(error.response?.data?.message);
        }
        console.log(data)
    };

    return (
        <form className="card" onSubmit={handleSubmit(onSubmit)}>
            <h2>Iniciar sesión</h2>

            <input
                placeholder="Usuario"
                {...register('username', { required: 'El usuario es obligatorio' })}
            />
            {errors.username && <p className="error">{errors.username.message}</p>}

            <input
                type="password"
                placeholder="Contraseña"
                {...register('password', { required: 'La contraseña es obligatoria' })}
            />
            {errors.password && <p className="error">{errors.password.message}</p>}


            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Entrando...' : 'Entrar'}
            </button>
        </form>
    );
};

export default Login;