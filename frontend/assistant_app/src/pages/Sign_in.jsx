import { useState } from "react";
import InputField from "../components/inputField";

function SignIn(){
    // Use state for updateing fields when user type
    const [formData, setFormData] = useState({
        username:"",
        email:"",
        password:""
    })
    //Use state for error display
    const [errors, setErrors] = useState({})
    
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setErrors({
            ...errors,
            [e.target.name]: "",
        });
    };

    const validate = () => {
        let newErrors = {};
        if(!formData.username){
            newErrors.username = "Username is required";
        }
        if(!formData.email){
            newErrors.email = "Email is required"
        }
        if(!formData.password){
            newErrors.password = "Password is required";
        }

        return newErrors
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        const validateErrors = validate();
        if(Object.keys(validateErrors).length > 0){
            setErrors(validateErrors);
            return;
        }
        console.log("Login Data: ", formData)
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-secondary shadow-lg rounded-2xl p-8 w-96">

                <h2 className="text-2xl text-primary  font-bold text-center mb-6">Sign In</h2>

                <form onSubmit={handleSubmit}>
                    <InputField
                        label="Username" name="username" value={formData.username} onChange={handleChange} placeholder="Enter Your Username" error={errors.username}
                        className="text-primary"
                    />

                    <InputField
                        label="Email" type="email" name="email" placeholder="Enter Your Mail Address" value={formData.email} onChange={handleChange}  error={errors.email}
                     />

                    <InputField
                        label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter Your Password" error={errors.password}
                    />
                    <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition mt-2">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}

export default SignIn