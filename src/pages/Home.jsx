import Header from '../components/Header'
import { Link } from 'react-router-dom';

const Home = () => {
    return(
        <>
            <Header/>
            <div className='min-h-screen flex flex-col items-center justify-center pb-100 pl-80 pr-80'>
                <p className='mb-12 text-purple-900 p-1.5 pl-3.5 pr-3.5 rounded-2xl bg-purple-100'>Plataforma de Pagos</p>
                <p className='mb-12 text-6xl font-extrabold text-center'>Gestión de pagos simplificada para empresas</p>
                <p className='mb-12 text-3xl font-light text-center text-gray-500'>Administra facturas, procesa pagos y gestiona tu empresa de forma segura con ezpay</p>
                <div className='flex flex-row items-center justify-center space-x-4'>
                    <Link to='/sign-up' className='bg-purple-900 pl-5 pr-5 pb-2 pt-2 rounded-md text-white hover:bg-purple-700'>Comenzar Ahora</Link>
                    <Link to='/sign-up' className='pl-5 pr-5 pb-2 pt-2 rounded-md border border-gray-300 shadow-xs hover:bg-gray-200'>Iniciar Sesión</Link>
                </div>
            </div>
        </>
    )
}

export default Home;