import { useNavigate } from "react-router";
import { CircleDollarSign } from 'lucide-react';

const Header = () => {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/'); 
      };

    return(
        <>
            <div className='shadow-sm pb-0.25'>
                <div className="flex items-center m-4 ml-40 mr-40">
                    <CircleDollarSign className='w-15 h-15 text-purple-900' onClick={handleClick}/>
                    <p className='ml-5 text-2xl font-extrabold font-mono text-purple-900' onClick={handleClick}>ezpay</p>
                </div>
            </div>
        </>
    )
}

export default Header;