import { jwtDecode } from "jwt-decode";
import React, { useState, useEffect } from 'react';
import Header from "../components/Header"
import RegisterCompany from '../components/RegisterCompany.jsx'
import CardCompany from "../components/CardCompany.jsx";
import Invoice from "../components/Invoice.jsx";


const CompanyInfo = () => {
    const token = localStorage.getItem('token')
    const decoded = jwtDecode(token);
    const rol = decoded.roles;
    const username = decoded.sub;

    const [datos, setDatos] = useState(null);

    const [refreshToggle, setRefreshToggle] = useState(0);
    const handleRegistrationSuccess = () => {
        setRefreshToggle(prev => prev + 1);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/companies/getCompanyByUser/${username}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
                );
                if (!response.ok) {
                    throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
                } else {
                    const json = await response.json();
                    setDatos(json);
                    console.log(json)
                }

            } catch (error) {
                console.error('Error al obtener datos:', error);
            }
        };
        fetchData();
    }, [refreshToggle]);


    return (
        <>
            <Header />
            {/** si el usuario autenticado tiene el rol "empresa", y además NO tiene empresa, se debe mostrar el form.  */}
            {rol === 'EMPRESA' && datos === null &&
                <RegisterCompany onSuccess={handleRegistrationSuccess} />
            }

            {rol === 'EMPRESA' && datos !== null &&
                <>
                    <div className="ml-40 mt-10">
                        <p className="font-bold text-3xl text-gray-800">Panel de la empresa</p>
                        <p className="text-gray-500 mt-2">Bienvenido, {datos.legalName}</p>
                    </div>
                    <CardCompany datos={datos} />
                    <Invoice/>
                    {/** módulo de facturas */}
                </>

            }

            {rol === 'EMPLEADO' &&
                <div className="mt-10 p-5 max-w-lg mx-auto bg-blue-50 border-l-4 border-blue-500 text-blue-700">
                    <p className="font-bold">Panel de Empleado</p>
                    <p>Aquí se mostrará la información y las opciones para el empleado.</p>
                    {/** qué debe ir acá? */}
                </div>
            }
        </>
    )
}

export default CompanyInfo;