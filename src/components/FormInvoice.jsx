import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from 'yup';
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

const FormInvoice = () => {
    const token = localStorage.getItem('token');
    const navigate = useNavigate();
    /**
     debo usar useEffect para actualizar los cambios en Invoice y mostrar la factura creada
     */
    const invoiceSchema = yup
        .object({
            receiverName: yup
                .string()
                .required('El nombre del emisor/cliente es obligatorio'),
            receiverCUIL: yup
                .string()
                .required('El CUIT/CUIL del emisor es obligatorio'),
            clientIdentifier: yup
                .string()
                .required('El identificador de cliente es obligatorio'),
            amount: yup
                .number()
                .transform((value, originalValue) => (originalValue === '' ? undefined : value))
                .required('El monto principal es obligatorio')
                .min(0.01, 'El monto debe ser positivo')
                .typeError('El monto debe ser un número válido'),
            secondAmount: yup
                .number()
                .transform((value, originalValue) => (originalValue === '' ? undefined : value))
                .nullable()
                .min(0, 'El segundo monto no puede ser negativo')
                .typeError('El segundo monto debe ser un número válido'),
            issueDate: yup
                .string()
                .required('La fecha de emisión es obligatoria'),
            dueDate: yup
                .string()
                .required('La fecha de vencimiento principal es obligatoria'),
            secondDueDate: yup
                .string()
                .nullable()

        })
        .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(invoiceSchema),
    })

    const onSubmit = (data) => {
        fetch('http://localhost:8080/api/v1/invoices', {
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

    return (
        <>
            <div className="flex justify-center w-full">
                <div className="rounded-xl border border-gray-300 bg-white shadow-xl w-full max-w-5xl p-10 mt-10">
                    <div className="flex flex-col justify-center items-center mt-5 mb-8">
                        <p className="font-bold text-xl text-gray-800">Nueva factura</p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                            <div className="space-y-6">
                                <div className="flex flex-col">
                                    <label htmlFor="cliente" className="mb-2 font-medium text-gray-700">Nombre del Cliente*</label>
                                    <input
                                        id="cliente"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Nombre de la empresa o persona que recibe"
                                        {...register("receiverName")}
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="cuil" className="mb-2 font-medium text-gray-700">CUIT/CUIL del Emisor*</label>
                                    <input
                                        id="cuil"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 20-33344455-5"
                                        {...register("receiverCUIL")}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="monto" className="mb-2 font-medium text-gray-700">Monto Principal ($)*</label>
                                    <input
                                        id="monto"
                                        type="number"
                                        step="0.01"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 1500.50"
                                        {...register("amount")}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="fechaEmision" className="mb-2 font-medium text-gray-700">Fecha de Emisión*</label>
                                    <input
                                        id="fechaEmision"
                                        type="date"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        {...register("issueDate")}
                                    />
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="flex flex-col">
                                    <label htmlFor="identificadorCliente" className="mb-2 font-medium text-gray-700">Identificador del Cliente*</label>
                                    <input
                                        id="identificadorCliente"
                                        type="text"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 12345678901234"
                                        {...register("receiverName")}
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="segundoMonto" className="mb-2 font-medium text-gray-700">Segundo Monto ($)</label>
                                    <input
                                        id="segundoMonto"
                                        type="number"
                                        step="0.01"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                        placeholder="Ej: 500.00"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="fechaVencimiento" className="mb-2 font-medium text-gray-700">Fecha Vencimiento Principal*</label>
                                    <input
                                        id="fechaVencimiento"
                                        type="date"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="segundaFechaVencimiento" className="mb-2 font-medium text-gray-700">Segunda Fecha de Vencimiento</label>
                                    <input
                                        id="segundaFechaVencimiento"
                                        type="date"
                                        className="border rounded-lg p-3 border-gray-300 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="mt-10 text-center flex flex-row ">
                            <div className="mr-10 w-full bg-gray-200 text-black py-3 rounded-lg font-semibold text-lg hover:bg-gray-400 transition duration-200 shadow-md" onClick={() => navigate(-1)}>Cancelar</div>
                            <button type="submit" className=" w-full bg-purple-900 text-white py-3 rounded-lg font-semibold text-lg hover:bg-purple-700 transition duration-200 shadow-md" >Agregar factura</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default FormInvoice;