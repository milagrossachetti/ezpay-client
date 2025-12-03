import Header from "../components/Header"
import { useNavigate } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useForm } from "react-hook-form";
import { useState } from 'react';



const SignIn = () => {

    const [serverError, setServerError] = useState('');

    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/sign-up');
    };

    const handleError = () => {
        navigate('/notfound')
    }


    const schema = yup
        .object({
            username: yup.string().required('El nombre de usuario es obligatorio'),
            password: yup
                .string()
                .required('La contraseña es obligatoria')
        })
        .required()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = (data) => {
        fetch('http://localhost:8080/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
            .then(response => response.json())
            .then(result => {
                if (result.token) {
                    const token = result.token;
                    localStorage.setItem('token', token);
                    navigate('/dashboardCompany');

                } else {
                    setServerError(result.error)
                }
            })
            .catch(err => console.log(err));
    };

    return (
        <>
            <Header />
            <div className="min-h-screen flex items-center justify-center mt-10">
                <div className="rounded-md border border-gray-300 shadow-lg w-full max-w-xl mb-100 ml-80 mr-80 p-10">
                    <p className="text-2xl font-bold mb-2 text-center">Iniciar sesión</p>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex flex-col justify-between">
                            <div className="flex flex-col mt-5">
                                <label htmlFor="" className="mb-3 font-sans">Usuario</label>
                                <input type="text" className="border rounded-lg p-2 border-gray-300" placeholder="juanperez1"
                                    {...register("username")}
                                />
                                <p className="text-red-500 text-sm">{errors.username?.message}</p>
                            </div>
                            <div className="flex flex-col mt-5">
                                <div className="flex flex-row justify-between">
                                    <label htmlFor="" className="mb-3 font-sans">Contraseña</label>
                                    <a className="text-sm text-blue-800" onClick={handleError}>¿Olvidaste tu contraseña?</a>
                                </div>
                                <input type="password" className="border rounded-lg p-2 border-gray-300"
                                    {...register("password")} />
                                <p className="text-red-500 text-sm">{errors.password?.message}</p>
                            </div>
                            <div className="flex flex-col mt-5">
                                <button type="submit" className="border rounded-lg p-2 border-gray-300 font-sans bg-purple-900 text-white hover:bg-purple-700">Iniciar sesión</button>
                            </div>
                            <p className="text-center mt-2 text-red-500">{serverError} </p>
                            <div className="flex items-center justify-center mt-3" onClick={handleClick} >
                                <p className="mr-0.5">¿No tienes una cuenta? </p><a className="text-blue-800" > Registrate</a>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default SignIn;