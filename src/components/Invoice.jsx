import React, { useState, useEffect } from 'react';
import FormInvoice from './FormInvoice';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const Invoice = ({ initialPage = 0, initialSize = 10 }) => {

    const API_BASE_URL = 'http://localhost:8080/api/v1/invoices';

    const token = localStorage.getItem('token');

    const [invoices, setInvoices] = useState([]);
    const [page, setPage] = useState(initialPage);
    const [size, setSize] = useState(initialSize);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchInvoices = async (currentPage, currentSize) => {
        if (!token) {
            setError("Error: Token de autenticación no encontrado.");
            return;
        }

        setLoading(true);
        setError(null);
        setInvoices([]);

        const url = `${API_BASE_URL}?page=${currentPage}&size=${currentSize}`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'accept': '*/*',
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(`Error HTTP ${response.status}: ${errorBody || response.statusText}`);
            }

            const data = await response.json();
            console.log(data)
            console.log(data.content)
            setInvoices(data.content || data);
        } catch (err) {
            console.error("Error al obtener facturas:", err);
            setError(err.message || "Error desconocido al cargar las facturas.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInvoices(page, size);
    }, [page, size]);



    return (
        <>
            <div className="flex flex-col mt-10 mb-8 ml-40 mr-40 rounded-lg border border-gray-300 shadow-md">
                <div className="flex flex-row justify-between ml-8 mt-8 mr-8">
                    <div>
                        <p className="font-bold text-2xl text-gray-800">Facturas</p>
                        <p className="text-gray-500 mt-1">Lista de todas las facturas registradas</p>
                    </div>
                    
                    <Link to='/register-invoice' className=' bg-purple-900 pl-5 pr-5 pb-2 pt-2 mb-4 rounded-md text-white hover:bg-purple-700'>
                    Nueva factura
                    </Link>
                </div>

                {loading && <p className="text-blue-500">Cargando facturas...</p>}
                {error && <p className="text-red-500 border border-red-300 p-3 bg-red-50 rounded-md">Error: {error}</p>}

                {!loading && invoices.length > 0 && (
                    <>
                        <ul className="space-y-3">
                            {invoices.map((invoice, index) => (
                                <li
                                    key={index}
                                    className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white"
                                >
                                    <p className="font-semibold text-lg">{`Factura ID: ${invoice.id || index + 1}`}</p>
                                    <p className="text-sm text-gray-600">Monto: ${invoice.amount || 'N/A'}</p>
                                    <p className="text-sm text-gray-600">Fecha: {invoice.date || 'N/A'}</p>
                                </li>
                            ))}
                        </ul>
                        <div className="flex space-x-4 mb-4 justify-center">
                            <button
                                onClick={() => setPage(p => Math.max(0, p - 1))}
                                disabled={page === 0 || loading}
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md disabled:opacity-50"
                            >
                                Página Anterior
                            </button>
                            <span className="self-center font-semibold">Página: {page + 1}</span>
                            <button
                                onClick={() => setPage(p => p + 1)}
                                disabled={loading}
                                className="px-4 py-2 bg-purple-900 text-white rounded-md hover:bg-purple-600 disabled:opacity-50"
                            >
                                Página Siguiente
                            </button>
                        </div>
                    </>
                )}
                {!loading && !error && invoices.length === 0 && <p className="text-gray-500 ml-8 mt-2 mb-8">La empresa no contiene facturas</p>}


            </div>
        </>
    )
}

export default Invoice;