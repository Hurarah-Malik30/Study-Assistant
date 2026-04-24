import { useState } from "react";
import InputField from "../components/inputField";
import BackgroundBubbles from "../components/BackgroundBubbles";
import Notification from "../components/notification";

function SignIn(){
    // Use state for updateing fields when user type
    const [formData, setFormData] = useState({
        username:"",
        password:""
    })
    //Use state for error display
    const [errors, setErrors] = useState({})

    //Notification state
    const [notification, setNotification] = useState(null);
    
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
        setNotification({
            message: "Login Successcful!",
            type: "success"
        })
        console.log("Login Data: ", formData)
    };

    return (
        <>
            <BackgroundBubbles/>
            
            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={() => setNotification(null)}
                />
            )}

            <div className="flex items-center justify-center min-h-screen">
                <div className="bg-secondary shadow-lg rounded-2xl p-8 w-96">

                    <h2 className="text-2xl text-primary  font-bold text-center mb-6">Sign In</h2>

                    <form onSubmit={handleSubmit}>

                        <InputField
                            label="Username" name="username" value={formData.username} onChange={handleChange} placeholder="Enter Your Username" error={errors.username}
                            className="text-primary"
                        />


                        <InputField
                            label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter Your Password" error={errors.password}
                            className="text-primary"
                        />

                        <div className="flex justify-end mt-2">
                            <button
                                type="button"
                                className="text-sm text-primary mb-2 underline underline-offset-2 hover:text-primary transition"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button type="submit" className="w-full bg-primary text-secondary font-semibold p-3 rounded-lg hover:bg-primary/90 hover:text-white transition mt-2">
                            Log In
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default SignIn