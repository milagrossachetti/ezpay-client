import { Building2 } from 'lucide-react';
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from 'react';


const RegisterCompany = ({ onSuccess }) => {
    const [serverError, setServerError] = useState('');


    const token = localStorage.getItem('token')
    // Define las categorías directamente en mayúsculas
    const categories = [
        "AGUA", "ALIVIO DE CAJA", "CEMENTERIOS PRIVADOS", "CLUBES", "COMPRAS EN INTERNET E-COMMERCE",
        "COMUNICACIONES CELULARES", "COMUNICACIONES LÍNEA FIJA", "COMUNICACIONES OTROS",
        "COMUNICACIONES PREPAGOS RECARGA", "CONSEJOS Y COLEGIOS PROFESIONALES", "CONSUMO CLIENTE INTERMEDIO",
        "CONSUMO OTROS", "CONSUMO PREPAGOS", "CONSUMO SEGURIDAD Y MONITOREO", "CONSUMO VENTA DIRECTA",
        "CONSUMO VIAJES ESTUDIANTES/TURISMO", "CRÉDITOS PRÉSTAMOS PERSONALES", "DEDICADO", "DESEMBOLSO",
        "ELECTRICIDAD", "ENTIDADES DE BIEN PÚBLICO DONACIÓN", "EXTRACCIÓN DE DINERO", "FINTECH BANCOS DIGITALES",
        "GAS", "GESTIÓN DE DEUDA", "HOME AND APPLIANCES", "INSTITUTO DE ENSEÑANZA", "MEDICINA PREPAGA",
        "MUTUALES", "NO DEFINIDO", "OBRAS SOCIALES", "PLANES DE VIVIENDA", "PRODUCTORES DE SEGUROS",
        "SEGUROS", "SINDICATOS", "TARJETAS DE CRÉDITO", "TÍTULOS DE CAPITALIZACIÓN", "TRIBUTOS MUNICIPALES",
        "TRIBUTOS NACIONALES Y PROVINCIALES", "TV SATELITAL/CABLE"
    ]

    const [selectedCategory, setSelectedCategory] = useState(categories[0] || "");

    const handleCategoryChange = (event) => {
        const value = event.target.value;
        console.log(value)
        console.log(value.toUpperCase())
        // Convierte el valor a mayúsculas
        const upperCaseValue = value.toUpperCase();

        setSelectedCategory(upperCaseValue);
        setValue('category', upperCaseValue, { shouldValidate: true });
    };

    const provinces = [
        "Ciudad Autónoma de Buenos Aires", "Buenos Aires", "Catamarca", "Chaco", "Chubut", "Córdoba",
        "Corrientes", "Entre Ríos", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones",
        "Neuquén", "Río Negro", "Salta", "San Juan", "San Luis", "Santa Cruz", "Santa Fe",
        "Santiago del Estero", "Tierra del Fuego, Antártida e Islas del Atlántico Sur", "Tucumán"
    ];

    const [selectedProvince, setSelectedProvince] = useState(provinces[0] || "");

    const handleProvinceChange = (event) => {
        const value = event.target.value;
        setSelectedProvince(value);
        setValue('province', value, { shouldValidate: true });
    };

    const companySchema = yup
        .object({
            category: yup
                .string()
                .required('La categoría es obligatoria'),
            address: yup
                .string()
                .required('La dirección es obligatoria')
                .max(100, 'La dirección no puede exceder los 100 caracteres'),
            province: yup
                .string()
                .required('La provincia es obligatoria'),
            city: yup
                .string()
                .required('La ciudad es obligatoria')
                .max(50, 'La ciudad no puede exceder los 50 caracteres'),
            legalName: yup
                .string()
                .required('El nombre legal es obligatorio')
                .min(3, 'El nombre legal debe tener al menos 3 caracteres'),
            cuit: yup
                .string()
                .required('El CUIT es obligatorio'),
            monthlyInvoices: yup
                .number()
                .transform((value, originalValue) => (originalValue === '' ? undefined : value))
                .required('La cantidad de facturas mensuales es obligatoria')
                .min(1, 'Debe ingresar al menos 1 factura')
                .integer('Debe ser un número entero')
                .typeError('La cantidad de facturas debe ser un número'),
            numberOfPayments: yup
                .number()
                .transform((value, originalValue) => (originalValue === '' ? undefined : value))
                .required('El número de pagos es obligatorio')
                .min(0, 'El número de pagos no puede ser negativo')
                .integer('Debe ser un número entero')
                .typeError('El número de pagos debe ser un número'),
            averageInvoice: yup
                .number()
                .transform((value, originalValue) => (originalValue === '' ? undefined : value))
                .required('El promedio de facturas es obligatorio')
                .min(0.01, 'El promedio debe ser mayor a 0')
                .typeError('El promedio de facturas debe ser un número'),

        })
        .required();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(companySchema),
    })

    const onSubmit = (data) => {
        fetch('http://localhost:8080/api/companies/registerCompany', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
        })
            .then(response => response.json())
            .then(result => {
                if (result.error) {
                    setServerError(result.error)
                } else {
                    onSuccess();
                    console.log('Registro exitoso.');
                }

            })
            .catch(err => {
                console.error("Error al enviar el formulario:", err);
                setServerError("Hubo un error al conectar con el servidor.");
            });
    };

    useEffect(() => {
        setValue('category', selectedCategory);
        setValue('province', selectedProvince);
    }, [selectedCategory, selectedProvince, setValue]);

    return (
        <>
            <div className="flex justify-center w-full">
                <div className="rounded-xl border border-gray-300 bg-white shadow-xl w-full max-w-5xl p-10 mt-10">
                    <div className="flex flex-col justify-center items-center mt-5 mb-8">
                        <Building2 className="text-purple-700 bg-purple-100 rounded-full w-14 h-14 p-3 mb-4" />
                        <p className="font-bold text-3xl text-gray-800">Sumá tu empresa</p>
                        <p className="text-gray-500 mt-2">Completa los datos para registrar tu empresa en el sistema.</p>
                    </div>
                    <form className="mt-8" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">

                            <div className="space-y-6">
                                <div className="flex flex-col">
                                    <label className="mb-2 font-medium text-gray-700">Categoría*</label>
                                    <select
                                        value={selectedCategory}
                                        onChange={handleCategoryChange}
                                        {...register("category")}
                                        className="border border-gray-300 p-3 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                    >
                                        <option value="" disabled>Elige una categoría</option>
                                        {categories.map((category, index) => (
                                            <option key={index} value={category}>{category}</option>
                                        ))}
                                    </select>
                                    <p className="text-red-500 text-sm">{errors.category?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="direccion" className="mb-2 font-medium text-gray-700">Dirección</label>
                                    <input
                                        id="direccion"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Av. Siempre Viva 742"
                                        {...register("address")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.address?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="provincia" className="mb-2 font-medium text-gray-700">Provincia</label>
                                    <select
                                        id="provincia"
                                        value={selectedProvince}
                                        onChange={handleProvinceChange}
                                        {...register("province")}
                                        className="border border-gray-300 p-3 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                    >
                                        <option value="" disabled>Elige una provincia</option>
                                        {provinces.map((province, index) => (
                                            <option key={index} value={province}>{province}</option>
                                        ))}
                                    </select>
                                    <p className="text-red-500 text-sm">{errors.province?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="ciudad" className="mb-2 font-medium text-gray-700">Ciudad</label>
                                    <input
                                        id="ciudad"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Springfield"
                                        {...register("city")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.city?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="facturasMensuales" className="mb-2 font-medium text-gray-700">Cantidad de facturas mensuales</label>
                                    <input
                                        id="facturasMensuales"
                                        type="number"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 500"
                                        {...register("monthlyInvoices")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.monthlyInvoices?.message}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex flex-col">
                                    <label htmlFor="cuit" className="mb-2 font-medium text-gray-700">CUIT</label>
                                    <input
                                        id="cuit"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 30-71000000-7"
                                        {...register("cuit")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.cuit?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="nombreLegal" className="mb-2 font-medium text-gray-700">Nombre legal</label>
                                    <input
                                        id="nombreLegal"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: EZ Pay S.A."
                                        {...register("legalName")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.legalName?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="numerosPagos" className="mb-2 font-medium text-gray-700">Números de pagos</label>
                                    <input
                                        id="numerosPagos"
                                        type="number"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 1500"
                                        {...register("numberOfPayments")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.numberOfPayments?.message}</p>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="promedioFacturas" className="mb-2 font-medium text-gray-700">Promedio de facturas</label>
                                    <input
                                        id="promedioFacturas"
                                        type="number"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 12000"
                                        {...register("averageInvoice")}
                                    />
                                    <p className="text-red-500 text-sm">{errors.averageInvoice?.message}</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-center mt-2 text-red-500">{serverError} </p>
                        <div className="mt-10 text-center">
                            <button type="submit" className="w-full md:w-1/2 bg-purple-900 text-white py-3 rounded-lg font-semibold text-lg hover:bg-purple-700 transition duration-200 shadow-md">Registrar empresa</button>
                        </div>

                    </form>
                </div>
            </div>
        </>
    )
}

export default RegisterCompany;