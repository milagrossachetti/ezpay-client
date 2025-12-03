import Header from "../components/Header";

const NotFound = () => {
    return(
        <>
            <Header/>
            <div className="flex flex-col items-center justify-center h-screen pb-45">
                <img src="src/assets/error.jpeg" />
                <p className="mt-3 text-red-600 text-2xl">Ups! Lo sentimos, esta funcionalidad aún no está disponible</p>
            </div>
        </>
        
        
    )
}

export default NotFound;