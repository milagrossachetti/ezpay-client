import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, CreditCard } from 'lucide-react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Payment from './Payment';
import ModalInvoice from './ModalInvoice';

const schema = yup.object({
    epc: yup.string().required('El código es obligatorio')
}).required();

const SearchInvoice = () => {
    const [invoice, setInvoice] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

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
    };
    

    const onSubmit = async (data) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`http://localhost:8080/api/v1/invoices/epc/${data.epc}`);
            if (!response.ok) throw new Error('Factura no encontrada');

            const result = await response.json();
            setInvoice(result);
        } catch (err) {
            setError(err.message);
            setInvoice(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col ml-40 mr-40">
                <div className="flex flex-row items-center w-full">
                    <input
                        {...register("epc")}
                        type="text"
                        placeholder="Buscar facturas por código electrónico de pago"
                        className={`w-full mt-10 rounded-lg border shadow-md p-4 outline-none focus:ring-2 focus:ring-purple-400 ${errors.epc ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-purple-900 mt-10 ml-4 rounded-lg border border-gray-300 shadow-md p-4 font-semibold hover:bg-purple-700 transition-colors text-white disabled:bg-gray-400"
                    >
                        {loading ? 'Buscando...' : 'Buscar'}
                    </button>
                </div>
                {errors.epc && <span className="text-red-500 text-sm mt-1">{errors.epc.message}</span>}
            </form>
            {invoice && (
                <div className="flex flex-col mt-10 mb-30 ml-40 mr-40 rounded-lg border border-gray-300 shadow-md">
                    <div className="flex flex-row justify-between ml-8 mt-8 mr-8">
                        <div>
                            <p className="font-bold text-2xl text-gray-800">Facturas</p>
                            {error ? (
                                <p className="text-red-500 mt-1">{error}</p>
                            ) : (
                                <p className="text-gray-500 mt-1">
                                    {'Resultados de la búsqueda'}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="overflow-x-auto mb-4 p-8 ">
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
                                <tr className="hover:bg-gray-50 transition duration-150" >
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

                                        {invoice.status === 'PENDING' && (
                                            <CreditCard
                                                className='text-purple-800 hover:text-purple-400 cursor-pointer'
                                                onClick={() => handleOpenPaymentModal(invoice)}
                                            />
                                        )}

                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <ModalInvoice
                open={isInvoiceModalOpen}
                handleClose={handleCloseInvoiceModal}
                invoice={selectedInvoice}
            />

            <Payment
                open={isPaymentModalOpen}
                handleClose={handleClosePaymentModal}
                invoice={selectedInvoice}
                onPaymentSuccess={handlePaymentSuccessful}
            />

        </>
    );
};

export default SearchInvoice;