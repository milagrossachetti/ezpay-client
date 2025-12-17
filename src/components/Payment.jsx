import React, { useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxWidth: '90vw',
    maxHeight: '90vh',
    overflowY: 'auto',
};

const Payment = ({ open, handleClose, invoice, onPaymentSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');
    const token = localStorage.getItem('token');

    const paymentStatus = useMemo(() => {
        if (!invoice) return null;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const dueDate = new Date(invoice.dueDate);
        const secondDueDate = invoice.secondDueDate ? new Date(invoice.secondDueDate) : null;

        if (today <= dueDate) {
            return {
                amount: invoice.amount,
                label: 'Primer Vencimiento',
                canBePaid: true
            };
        }

        if (secondDueDate && today <= secondDueDate) {
            return {
                amount: invoice.secondAmount,
                label: 'Segundo Vencimiento (Recargo)',
                canBePaid: true
            };
        }

        return {
            amount: null,
            label: 'Factura Vencida - No se puede pagar',
            canBePaid: false
        };
    }, [invoice]);

    if (!invoice || !paymentStatus) return null;

    const epc = invoice.paymentStub?.electronicPaymentCode || 'Código no disponible';
    const isEpcAvailable = epc !== 'Código no disponible' && paymentStatus.canBePaid;
    

    const handleProcessPayment = async () => {
        setLoading(true);
        setServerError('');

        const payload = {
            epc: epc,
            amountReceived: paymentStatus.amount.toFixed(2),
        };
        console.log(payload)

        try {
            const response = await fetch('http://localhost:8080/api/v1/payments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (!response.ok) {
                setServerError(result.message || `Error HTTP ${response.status}`);
            } else {
                onPaymentSuccess(result);
            }
        } catch (err) {
            setServerError("Error de conexión con el servidor.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal open={open} onClose={handleClose}>
            <Box className="bg-white p-6 rounded-xl shadow-2xl focus:outline-none" sx={modalStyle}>
                <Typography variant="h6" className="font-bold text-2xl text-purple-900 mb-4 border-b pb-3">
                    Proceso de Pago
                </Typography>

                <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-700">
                        <div className="font-semibold text-gray-900">Cliente:</div>
                        <div>{invoice.receiverName}</div>

                        <div className="font-semibold text-gray-900">Vencimiento 1:</div>
                        <div className={paymentStatus.label.includes('Primer') ? 'font-bold text-green-700' : ''}>
                            {invoice.dueDate} (${invoice.amount.toFixed(2)})
                        </div>

                        {invoice.secondDueDate && (
                            <>
                                <div className="font-semibold text-gray-900">Vencimiento 2:</div>
                                <div className={paymentStatus.label.includes('Segundo') ? 'font-bold text-orange-700' : ''}>
                                    {invoice.secondDueDate} (${invoice.secondAmount.toFixed(2)})
                                </div>
                            </>
                        )}

                        <div className="font-semibold text-gray-900">EPC:</div>
                        <div className="break-all font-mono text-purple-800">{epc}</div>
                    </div>

                    <div className="mt-4 pt-3 flex flex-col items-end border-t border-purple-300">
                        <p className="text-xs font-bold text-purple-600 uppercase">{paymentStatus.label}</p>
                        <div className="flex justify-between items-center w-full">
                            <p className="text-xl font-extrabold text-gray-800">TOTAL A PAGAR:</p>
                            <p className={`text-3xl font-extrabold ${paymentStatus.canBePaid ? 'text-green-600' : 'text-red-600'}`}>
                                {paymentStatus.amount ? `$${paymentStatus.amount.toFixed(2)}` : '---'}
                            </p>
                        </div>
                    </div>
                </div>

                {serverError && (
                    <p className="text-center text-red-600 mb-4 p-2 bg-red-50 rounded border border-red-200">
                        {serverError}
                    </p>
                )}

                {!paymentStatus.canBePaid && (
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-3 mb-4">
                        <p className="text-amber-700 text-sm">Esta factura ya no puede ser pagada por ventanilla debido a que ha expirado.</p>
                    </div>
                )}

                <div className="mt-6 flex justify-end space-x-4">
                    <button
                        onClick={handleClose}
                        disabled={loading}
                        className="bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleProcessPayment}
                        disabled={loading || !isEpcAvailable}
                        className="bg-purple-900 text-white py-2 px-4 rounded-lg font-semibold hover:bg-purple-800 transition disabled:bg-gray-400"
                    >
                        {loading ? 'Procesando...' : paymentStatus.canBePaid ? `Pagar $${paymentStatus.amount.toFixed(2)}` : 'Pago No Disponible'}
                    </button>
                </div>
            </Box>
        </Modal>
    );
};

export default Payment;