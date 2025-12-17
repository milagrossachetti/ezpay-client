import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ModalInvoice from './ModalInvoice';
import { Eye, CreditCard } from 'lucide-react';
import { useNavigate } from "react-router";
import Payment from './Payment';

const Invoice = ({ initialPage = 0, initialSize = 5 }) => {
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const navigate = useNavigate();

    const handleOpenInvoiceModal = (invoiceData) => {
        setSelectedInvoice(invoiceData);
        setIsInvoiceModalOpen(true);
    };

    const handleCloseInvoiceModal = () => {
        setIsInvoiceModalOpen(false);
        setSelectedInvoice(null);
    };

    const handleOpenPaymentModal = (invoiceData) => {
        setSelectedInvoice(invoiceData);
        setIsPaymentModalOpen(true);
    };

    const handleClosePaymentModal = () => {
        setIsPaymentModalOpen(false);
        setSelectedInvoice(null);
    };
    const handlePaymentSuccessful = () => {
        handleClosePaymentModal();
        fetchInvoices(page, size);
    };


    const API_BASE_URL = 'http://localhost:8080/api/v1/invoices';

    const token = localStorage.getItem('token');

    const [invoices, setInvoices] = useState([]);
    const [page, setPage] = useState(initialPage);
    const [size, setSize] = useState(initialSize);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [content, setContent] = useState({})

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
            setContent(data);
            setInvoices(data.content);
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
            <div className="flex flex-col mt-10 mb-30 ml-40 mr-40 rounded-lg border border-gray-300 shadow-md">
                <div className="flex flex-row justify-between ml-8 mt-8 mr-8">
                    <div>
                        <p className="font-bold text-2xl text-gray-800">Facturas</p>
                        <p className="text-gray-500 mt-1">Lista de todas las facturas registradas</p>
                    </div>

                    <Link
                        to='register-invoice'
                        className=' bg-purple-900 pl-5 pr-5 pb-2 pt-2 mb-4 rounded-md text-white hover:bg-purple-700'>
                        Nueva factura
                    </Link>
                </div>

                {loading && <p className="text-blue-500">Cargando facturas...</p>}
                {error && <p className="text-red-500 border border-red-300 p-3 bg-red-50 rounded-md">Error: {error}</p>}

                {!loading && invoices.length > 0 && (
                    <>
                        <div className="overflow-x-auto mb-4 p-8  ">
                            <table className="min-w-full divide-y divide-gray-200 rounded-lg overflow-hidden">
                                <thead className="">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">ID de Factura</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Cliente</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Monto</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Vencimiento</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Estado</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200" >
                                    {invoices.map((invoice, index) => (
                                        <tr key={index} className="hover:bg-gray-50 transition duration-150" >
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {invoice.id.substring(0, 8)}...
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {invoice.receiverName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                ${invoice.amount}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {invoice.dueDate}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {invoice.status === 'PENDING' && (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                        PENDIENTE
                                                    </span>
                                                )}
                                                {invoice.status === 'PAID' && (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-gren-800">
                                                        PAGADA
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap flex justify-around">
                                                <Eye onClick={() => {
                                                    handleOpenInvoiceModal(invoice);
                                                    console.log(invoice)
                                                }} className='text-purple-800 hover:text-purple-400 cursor-pointer' />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex space-x-4 mb-8 justify-center">
                            <button
                                onClick={() => setPage(p => Math.max(0, p - 1))}
                                disabled={loading || content.first}
                                className={`px-4 py-2 rounded-md transition duration-150 ease-in-out ${loading || content.first
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-70'
                                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                                    }`}
                            >
                                Página Anterior
                            </button>
                            <span className="self-center font-semibold">
                                Página: {page + 1} de {content.totalPages || '...'}
                            </span>
                            <button
                                onClick={() => setPage(p => p + 1)}
                                disabled={loading || content.last}
                                className={`px-4 py-2 rounded-md transition duration-150 ease-in-out ${loading || content.last
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-70'
                                    : 'bg-purple-900 text-white hover:bg-purple-700'
                                    }`}
                            >
                                Página Siguiente
                            </button>
                        </div>

                    </>
                )}
                {!loading && !error && invoices.length === 0 && <p className="text-gray-500 ml-8 mt-2 mb-8">La empresa no contiene facturas</p>}

                <ModalInvoice
                    open={isInvoiceModalOpen}
                    handleClose={handleCloseInvoiceModal}
                    invoice={selectedInvoice}
                />
            </div>
        </>
    )
}

export default Invoice;