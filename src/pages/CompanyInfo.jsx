import { jwtDecode } from "jwt-decode";
import React, { useState, useEffect } from 'react';
import Header from "../components/Header"
import RegisterCompany from '../components/RegisterCompany.jsx'
import CardCompany from "../components/CardCompany.jsx";
import Invoice from "../components/Invoice.jsx";
import { Outlet } from 'react-router-dom';
import SearchInvoice from "../components/SearchInvoice.jsx";


const CompanyInfo = () => {
    const token = localStorage.getItem('token');
    let rol = null;
    let username = null;

    const [datos, setDatos] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const [refreshToggle, setRefreshToggle] = useState(0);
    const handleRegistrationSuccess = () => {
        setRefreshToggle(prev => prev + 1);
    };
    if (token) {
        try {
            const decoded = jwtDecode(token);
            rol = decoded.roles;
            username = decoded.sub;
        } catch (e) {
            console.error("Error decodificando el token:", e);
        }
    }

    // se debe actualizar también al iniciar sesión, ya que si ya tiene una empresa, se debe mostrar la misma
    useEffect(() => {
        if (rol === "EMPRESA") {
            console.log(rol)
            const fetchData = async () => {

                setIsLoading(true);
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
                } finally {
                    setIsLoading(false);
                }
            };
            fetchData();
        } else {
            setIsLoading(false); 
            setDatos(null); 
        }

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
                    <Outlet />
                </>

            }

            {rol === 'EMPLEADO' &&
                <>
                    <div className="ml-40 mt-10">
                        <p className="font-bold text-3xl text-gray-800">Panel del empleado</p>
                        <p className="text-gray-500 mt-2">Bienvenido, {username}</p>
                    </div>
                    <SearchInvoice/>
                    
                </>

            }
        </>
    )
}

export default CompanyInfo;