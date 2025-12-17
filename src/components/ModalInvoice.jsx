import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { format } from 'date-fns';
import Barcode from 'react-barcode';


const formatDate = (dateString) => {
    return dateString ? format(new Date(dateString), 'dd/MM/yyyy') : 'N/A';
};

const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxWidth: '90vw',
};


const ModalInvoice = ({ open, handleClose, invoice }) => {

    if (!invoice) return null;

    const statusColor = invoice.status === 'PENDING'
        ? 'text-red-600 bg-red-100'
        : 'text-green-600 bg-green-100';

    return (
        <div>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box
                    className="bg-white p-6 rounded-xl shadow-2xl w-full focus:outline-none"
                    sx={modalStyle}
                >
                    <Typography
                        id="modal-modal-title"
                        variant="h6"
                        component="h2"
                        className="font-bold text-2xl text-purple-900 mb-4 border-b pb-3"
                    >
                        Detalles de la Factura
                    </Typography>

                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-gray-700">

                            <div className="font-semibold text-gray-900">ID:</div>
                            <div className="break-all">{invoice.id}</div>

                            <div className="font-semibold text-gray-900">Nombre del Cliente:</div>
                            <div>{invoice.receiverName}</div>

                            <div className="font-semibold text-gray-900">CUIL/CUIT del Cliente:</div>
                            <div>{invoice.receiverCUIL}</div>

                            <div className="font-semibold text-gray-900">Identificador Cliente:</div>
                            <div>{invoice.clientIdentifier}</div>

                            <hr className="col-span-2 border-gray-300 my-1" />

                            <div className="font-semibold text-gray-900">Fecha de Emisión:</div>
                            <div>{formatDate(invoice.issueDate)}</div>

                            <div className="font-semibold text-gray-900">Fecha Vencimiento:</div>
                            <div>{formatDate(invoice.dueDate)}</div>

                            <div className="font-semibold text-gray-900">Monto:</div>
                            <div>${invoice.amount ? invoice.amount.toFixed(2) : 'N/A'}</div>

                            {invoice.secondAmount !== null && (
                                <>
                                    <div className="font-semibold text-gray-900">Segundo Monto:</div>
                                    <div>${invoice.secondAmount ? invoice.secondAmount.toFixed(2) : 'N/A'}</div>
                                </>
                            )}

                            {invoice.secondDueDate && (
                                <>
                                    <div className="font-semibold text-gray-900">Segunda Fecha de Vencimiento:</div>
                                    <div>{formatDate(invoice.secondDueDate)}</div>
                                </>
                            )}

                            <hr className="col-span-2 border-gray-300 my-1" />

                            <div className="font-semibold text-gray-900">Estado:</div>
                            <div className={`font-bold py-1 px-2 rounded-lg text-center ${statusColor}`}>
                                {invoice.status}
                            </div>

                        </div>
                        <Barcode value={invoice.paymentStub.electronicPaymentCode} className='w-full' />
                    </div>

                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={handleClose}
                            className="bg-purple-900 text-white py-2 px-4 rounded-lg font-semibold hover:bg-purple-700 transition duration-150 shadow-md"
                        >
                            Cerrar
                        </button>
                    </div>

                </Box>
            </Modal>
        </div>
    )
}

export default ModalInvoice;