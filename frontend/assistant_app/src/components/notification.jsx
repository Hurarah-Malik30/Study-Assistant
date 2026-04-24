import { useEffect } from "react";

function Notification({message, type="success", onClose}) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        },3000);

        return () => clearTimeout(timer)
    }, [onClose]);

    const colors = {
        success: "bg-green-500",
        error: "bg-red-500",
        info: "bg-yellow-500",
    };

    return(
        <div className={`fixed top-8 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl text-white shadow-lg animate-bounce transition-all duration-300 ease-in-out z-50 ${colors[type]}`}>
            {message}
        </div>
    )
}

export default Notification