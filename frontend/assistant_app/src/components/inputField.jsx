import React from "react";

function InputField({
    label,type="text",name,value,onChange,placeholder,error,required=false
}){
    return (
        <div className="mb-4">
            {label && (<label className="block text-sm mb-1 font-medium text-white"> {label} </label>)}

            <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} required={required}
                className={`w-full bg-white p-3 border rounded-lg outline-none transition placeholder:text-black border-primary
                    ${error 
                      ? "border-red-500 focus:ring-2 focus:ring-red-600"  
                      : "focus:ring-2 focus:ring-primary/90 "
                }`}
            />

            {error && (
                <p className="text-red-500 text-sm mt-1">
                    {error}
                </p>
            )}
        </div>    
    );
}

export default InputField;