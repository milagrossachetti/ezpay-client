import Header from "../components/Header";
import { Building2, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"
import { useNavigate } from "react-router";
import * as yup from "yup"



const Form = () => {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/sign-in');
    };

    const [serverError, setServerError] = useState('');
    const [categorySelected, setCategorySelected] = useState(null);

    const schema = yup
        .object({
            firstname: yup.string().required('First name is required'),
            lastName: yup.string().required('El apellido es obligatorio'),
            birth: yup
                .date()
                .nullable()
                .transform((curr, orig) => (orig === '' ? null : curr))
                .required('La fecha de nacimiento es obligatoria'),
            username: yup.string().required('El nombre de usuario es obligatorio'),
            password: yup
                .string()
                .required('La contraseña es obligatoria')
                .min(8, 'La contraseña debe tener al menos 8 caracteres')
                .matches(/[A-Z]/, 'La contraseña debe contener al menos una letra mayúscula'),
            email: yup.string().email('Debe ser un email válido').required('El email es obligatorio'),
            phone: yup.string().required('El teléfono es obligatorio'),
            rol: yup.string().required('El rol es obligatorio')
        })
        .required()

    const handleCateogySelected = (category) => {
        setCategorySelected(category)
        setValue('rol', category.toUpperCase(), { shouldValidate: true });
    }

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = (data) => {
        fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
            .then(response => response.json())
            .then(result => {
                if (result.error) {
                    setServerError(result.error);
                } else {
                    navigate('/sign-in')
                }

            })
            .catch(err => console.log(err));
    };



    const style = "flex flex-row justify-center items-center p-2 m-1 rounded-lg w-full shadow cursor-pointer transition-all duration-200";

    const typeCompany = categorySelected === 'Empresa'
        ? 'bg-purple-500 text-white'
        : 'bg-white text-gray-700 hover:bg-purple-50';

    const typeEmployee = categorySelected === 'Empleado'
        ? 'bg-purple-500 text-white'
        : 'bg-white text-gray-700 hover:bg-purple-50';


    return (
        <>
            <Header />
            <div className="min-h-screen flex items-center justify-center mt-10">
                <div className="rounded-md border border-gray-300 shadow-lg w-full max-w-xl mb-100 ml-80 mr-80 p-10">
                    <div className="flex flex-col items-center">
                        <p className="text-2xl font-bold mb-2">Crear cuenta</p>
                        <p className="text-lg text-gray-500 mb-2 text-center">Selecciona tu tipo de cuenta y completa el formulario</p>
                    </div>
                    <div className="flex flex-row items-center justify-center w-full bg-purple-100 rounded-lg">
                        <div
                            className={`${style} ${typeCompany}`}
                            onClick={() => handleCateogySelected('Empresa')}>
                            <Building2 className='w-5 h-5' />
                            <p className="text-sm ml-2">Empresa</p>
                        </div>
                        <div
                            className={`${style} ${typeEmployee}`}
                            onClick={() => handleCateogySelected('Empleado')}>
                            <User className='w-5 h-5' />
                            <p className="text-sm ml-2">Empleado</p>
                        </div>
                    </div>
                    <p className="text-red-500 text-sm">{errors.rol?.message}</p>
                    <div>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex flex-row justify-between">
                                <div className="w-full mr-2">
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Nombre*</label>
                                        <input type="text" className="border rounded-lg p-2 border-gray-300" placeholder="Juan"
                                            {...register("firstname")} />
                                        <p className="text-red-500 text-sm">{errors.firstname?.message}</p>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Apellido*</label>
                                        <input type="text" className="border rounded-lg p-2 border-gray-300" placeholder="Pérez"
                                            {...register("lastName")} />
                                        <p className="text-red-500 text-sm">{errors.lastName?.message}</p>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Fecha de nacimiento*</label>
                                        <input type="date" className="border rounded-lg p-2 border-gray-300"
                                            {...register("birth")} />
                                        <p className="text-red-500 text-sm">{errors.birth?.message}</p>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Email*</label>
                                        <input type="email" className="border rounded-lg p-2 border-gray-300" placeholder="nombre@dominio.com"
                                            {...register("email")} />
                                        <p className="text-red-500 text-sm">{errors.email?.message}</p>
                                    </div>
                                </div>
                                <div className="w-full ml-2">
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Teléfono*</label>
                                        <input type="phone" className="border rounded-lg p-2 border-gray-300" placeholder="3865348167"
                                            {...register("phone")} />
                                        <p className="text-red-500 text-sm">{errors.phone?.message}</p>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Nombre de usuario*</label>
                                        <input type="text" className="border rounded-lg p-2 border-gray-300" placeholder="juanperez1"
                                            {...register("username")} />
                                        <p className="text-red-500 text-sm">{errors.username?.message}</p>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Contraseña*</label>
                                        <input type="password" className="border rounded-lg p-2 border-gray-300"
                                            {...register("password")} />
                                        <p className="text-red-500 text-sm">{errors.password?.message}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col mt-5">
                                <button type="submit" className="border rounded-lg p-2 border-gray-300 font-sans bg-purple-900 text-white hover:bg-purple-700">Crear cuenta</button>
                            </div>
                            <p className="text-center mt-2 text-red-500">{serverError} </p>
                            <div className="flex items-center justify-center mt-3" onClick={handleClick}>
                                <p className="mr-0.5">¿Ya tienes una cuenta? </p><a className="text-blue-800" > Inicia sesión</a>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Form;