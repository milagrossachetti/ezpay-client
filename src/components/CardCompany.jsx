import { Building2, MapPin, FileCheck } from 'lucide-react';

const CardCompany = ({ datos }) => {
    return (
        <>
            <div className="flex flex-col mt-10 mb-8 ml-40 mr-40 bg-purple-50 rounded-lg border border-gray-300 shadow-md">
                <div className='flex flex-row m-8 items-center'>
                    <Building2 className="text-purple-700 bg-purple-100 rounded-lg w-18 h-18 p-3 mb-4" />
                    <div className='ml-5'>
                        <p className='text-2xl font-semibold '>{datos.legalName}</p>
                        <p className='text-gray-500 font-medium mt-1'>CUIT: {datos.cuit}</p>
                        <p className='bg-purple-100 text-center rounded-full font-medium mt-2'>{datos.category}</p>
                    </div>
                </div>
                <div className='flex flex-row ml-8 mr-8 mb-8 justify-between items-center'>
                    <div className='flex flex-row items-center'>
                        <MapPin className='bg-white p-3 w-12 h-12 rounded-md text-gray-600'/>
                        <div className='ml-3'>
                            <p className='font-semibold'>Ubicacion</p>
                            <p className='text-gray-700'>{datos.address}</p>
                            <p className='text-gray-700'>{datos.province}, {datos.city}</p>
                        </div>
                    </div>
                    <div className='flex flex-row items-center'>
                        <FileCheck className='bg-white p-3 w-12 h-12 rounded-md text-gray-600'/>
                        <div className='ml-3'>
                            <p className='font-semibold'>Facturación mensual</p>
                            <p className='text-gray-700'>{datos.monthlyInvoices} facturas</p>
                            <p className='text-gray-700'>{datos.numberOfPayments} pagos</p>
                        </div>
                    </div>
                    <div className='flex flex-row items-center'>
                        <FileCheck className='bg-white p-3 w-12 h-12 rounded-md text-gray-600'/>
                        <div className='ml-3'>
                            <p className='font-semibold'>Monto promedio</p>
                            <p className='text-gray-700'>${datos.averageInvoice}</p>
                        </div>
                    </div>
                </div>




            </div>
        </>
    )
}

export default CardCompany