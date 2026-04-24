import { useState } from "react";
import InputField from "../components/inputField";
import BackgroundBubbles from "../components/BackgroundBubbles";
import Notification from "../components/notification";

function SignUp (){
    const [formData, setFormData] = useState({
        username: "",
        email:"",
        password:"",
        confirm_password:""
    });

    const [errors, setErrors] = useState({});

    const [notification, setNotification] = useState()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
        setErrors({
            ...errors,
            [e.target.name]: ""
        })
    };

    const validate = () => {
        let newErrors = {}
        const password = formData.password;
        const usernameRegex = /^[a-zA-Z0-9_]+$/;
        const passwordRegex = /^(?=.*[0-9])(?=.*[^a-zA-Z0-9])/;

        // Usernaem Validations
       if (!formData.username) {
            newErrors.username = "Username is required";
        } else if (!usernameRegex.test(formData.username)) {
            newErrors.username = "Username can only contain letters, numbers and underscores (no spaces)";
        }

        // Gmail Validations
        if(!formData.email){
            newErrors.email = "Email is required";
        }

        // Password Validations
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters long";
        } else if (password.includes(" ")) {
            newErrors.password = "Spaces are not allowed in password";
        } else if (!passwordRegex.test(password)) {
            newErrors.password = "Password must contain at least one number and one special character";
        }

        // Confirm Password Validations
        if(!formData.confirm_password || formData.password !== formData.confirm_password ){
            newErrors.confirm_password = "Paaswords must match";
        }
        return newErrors
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        const validateErros = validate()
        if(Object.keys(validateErros).length > 0){
            setErrors(validateErros)
            return
        }
        console.log("Register Data: ", formData)
        setNotification({
            message: "Account created successfully!",
            type: "success"
        })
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

            <div className="flex items-center justify-center min-h-screen bg-transparent">
                <div className="bg-secondary shadow-lg rounded-2xl p-8 w-90 my-5 lg:w-100">

                    <h2 className="text-2xl text-primary  font-bold text-center mb-6">Sign Up</h2>

                    <form onSubmit={handleSubmit}>
                        <InputField
                            label="Username" name="username" value={formData.username} onChange={handleChange} placeholder="Enter Your Username" error={errors.username}
                        />

                        <InputField
                            label="Email" type="email" name="email" placeholder="Enter Your E-Mail Address" value={formData.email} onChange={handleChange}  error={errors.email}
                        />

                        <InputField
                            label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter Your Password" error={errors.password}
                        />

                        <InputField
                            label="Confirm Passowrd" type="password" name="confirm_password" value={formData.confirm_password} onChange={handleChange} placeholder="Re-enter Your Password" error={errors.confirm_password}
                        />

                        <div className="text-sm mt-2 text-white flex justify-end items-center">
                            <span>Already have an account?</span>

                            <a
                                href=""
                                className="ml-1 text-primary underline underline-offset-2 hover:text-primary/80 transition"
                            >
                                Log in
                            </a>
                            </div>
                        
                        <button type="submit" className="w-full bg-primary text-secondary font-semibold p-3 rounded-lg hover:bg-primary/90 hover:text-white transition mt-2">
                            Create Account
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
} 

export default SignUp