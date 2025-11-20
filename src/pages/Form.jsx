import Header from "../components/Header";
import { Building2, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";

/*type Inputs = {
        firstname: string,
        lastName: string,
        birth: string,
        username: Date,
        password: string,
        email: string,
        phone: string,
        rol: string
    };*/

const Form = () => {

    const [categorySelected, setCategorySelected] = useState(null);

    const handleCateogySelected = (category) => {
        setCategorySelected(category)
    }
    
    const style = "flex flex-row justify-center items-center p-2 m-1 rounded-lg w-full shadow cursor-pointer transition-all duration-200";
    
    const typeCompany = categorySelected === 'Empresa'
        ? 'bg-purple-500 text-white' 
        : 'bg-white text-gray-700 hover:bg-purple-50'; 

    const typeEmployee = categorySelected === 'Empleado'
        ? 'bg-purple-500 text-white' 
        : 'bg-white text-gray-700 hover:bg-purple-50'; 

    

    /*const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<Inputs>()*/

    //const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)

    return(
        <>
            <Header/>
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
                            <User className='w-5 h-5'/>
                            <p className="text-sm ml-2">Empleado</p>
                        </div>
                    </div>
                    <div>
                        <form >
                            <div className="flex flex-row justify-between">
                                <div className="w-full mr-2">
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Nombre*</label>
                                        <input type="text" className="border rounded-lg p-2 border-gray-300" placeholder="Juan"
                                            />
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Apellido*</label>
                                        <input type="text" className="border rounded-lg p-2 border-gray-300" placeholder="Pérez"/>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Fecha de nacimiento*</label>
                                        <input type="date" className="border rounded-lg p-2 border-gray-300" placeholder="Juan Pérez"/>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Email*</label>
                                        <input type="email" className="border rounded-lg p-2 border-gray-300" placeholder="nombre@dominio.com"/>
                                    </div>
                                </div>
                                <div className="w-full ml-2">
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Teléfono*</label>
                                        <input type="phone" className="border rounded-lg p-2 border-gray-300" placeholder="3865348167"/>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">Nombre de usuario*</label>
                                        <input type="date" className="border rounded-lg p-2 border-gray-300" placeholder="juanperez1"/>
                                    </div>
                                    <div className="flex flex-col mt-5">
                                        <label htmlFor="" className="mb-3 font-sans">contraseña*</label>
                                        <input type="password" className="border rounded-lg p-2 border-gray-300"/>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col mt-5">
                                <button type="submit" className="border rounded-lg p-2 border-gray-300 font-sans bg-purple-900 text-white hover:bg-purple-700">Crear cuenta</button>
                            </div>
                            <div className="flex items-center justify-center mt-2">
                                <a href="#" className="text-blue-800">¿Olvidaste tu contraseña?</a>
                            </div>
                            
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Form;