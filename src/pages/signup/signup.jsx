import React, { useEffect, useState } from 'react';
import { ArrowLeft, Home, Mail, Eye, EyeOff } from 'lucide-react';
import background from '../../assets/img.png'
import logo from '../../assets/logo.png'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authcontex';
import { doCreateuserwithemailandpassword } from '../../Services/auth';
import Swal from 'sweetalert2';
const Signup = () => {
    const userLoggedIn = useAuth();
    console.log(userLoggedIn);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [IsRegistering, setIsRegistering] = useState();
    const [token, settoken] = useState();

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    console.log(formData.email)

    useEffect(() => {
        let tok = JSON.parse(localStorage.getItem('token'));
        settoken(tok);
    }, []);
    const handleSubmit = async () => {
        console.log('Form submitted:', formData);
        if (!IsRegistering) {
            setIsRegistering(true);
            const res = await doCreateuserwithemailandpassword(formData.email, formData.password).then(res => setTimeout(() => {
                Swal.fire({
                    title: "Good job!",
                    text: "You just created an account!",
                    icon: "success"
                });
                navigate('/login')
            }, 2000)).catch(err =>
                Swal.fire({
                    title: "Good job!",
                    text: "You just created an account!",
                    icon: "success"
                })
            )

        }
    };

    return (
        <div className="min-h-screen bg-white ">
            {token ? <Navigate to={'/'} /> : ''}
            <header className="flex justify-between items-center sm:px-10 px-2 py-6 bg-white border-b border-gray-100 w-screen">
                {/* Back to Homepage Button */}
                <Link to={'/'} className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors text-gray-600">
                    <ArrowLeft className="w-4 h-4" />
                    <span className="md:text-[18px] text-[12px] font-normal">Back to Homepage</span>
                </Link>

                {/* PropBot Logo - Center positioned */}
                <div className="flex items-center gap-2">
                    <img className="w-8 h-8 text-blue-600" src={logo} />
                    <span className="md:text-[24px] text-16px font-bold text-gray-900">PropBot</span>
                </div>

                {/* About Us Button */}
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1E3A8A] text-white rounded-full hover:bg-blue-700 transition-colors">
                    <span className="md:text-[18px] text-[12px] font-medium">About Us</span>
                    <div className="w-5 h-5 border border-white rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium">i</span>
                    </div>
                </button>
            </header>
            {/* Left Side - Form */}
            <div className='flex '>
                <div className="w-full lg:w-[40%] flex flex-col items-center">

                    {/* Form Section - Exact spacing and positioning */}
                    <div className=" px-2 py-18 w-[80%]">
                        <div className="">
                            {/* Title - Exact font size and weight */}
                            <h1 className="text-[34px] font-bold text-[#1E1E1E] mb-6 text-center">Create new account</h1>

                            <div className="space-y-6">
                                {/* Name Field */}
                                <div className=''>
                                    <label className="block text-[18px] font-medium text-[#000000] mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter Your Full Name"
                                        className="w-full px-4 py-4.5 border border-[#1E3A8A] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm placeholder-gray-400 shadow-md shadow-[#00000029]"
                                    />
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label className="block text-[18px] font-medium text-[#000000] mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="Enter Your Email Id"
                                            className="w-full px-4 py-3.5 pr-11 border border-[#1E3A8A] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm placeholder-gray-400 shadow-md shadow-[#00000029]"
                                        />
                                        <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label className="block text-[18px] font-medium text-[#000000] mb-2">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            placeholder="Enter Your Password"
                                            className="w-full px-4 py-3.5 pr-11 border border-[#1E3A8A] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm placeholder-gray-400 shadow-md shadow-[#00000029]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password Field */}
                                <div>
                                    <label className="block text-[18px] font-medium text-[#000000] mb-2">
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                            placeholder="Confirm Your Password"
                                            className="w-full px-4 py-3.5 pr-11 border border-[#1E3A8A] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm placeholder-gray-400 shadow-md shadow-[#00000029]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                        >
                                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Create Account Button - Exact styling */}
                                <div className='w-full flex justify-center'>
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        className="w-[80%] mx-auto relative left-0 right-0 bg-[#1E3A8A] text-white py-3 px-4 rounded-[50px] font-medium hover:bg-blue-700 transition-colors text-[24px] mt-3 drop-shadow-[2px 2px 10px] drop-shadow-[#00000029] drop-shadow-md"
                                    >
                                        Create Account
                                    </button>
                                </div></div>

                            {/* Login Link - Exact positioning */}
                            <p className="text-center mt-8 text-gray-600 text-sm">
                                Already have an account?{' '}
                                <Link to={'/login'} className="text-blue-600 hover:text-blue-700 font-medium " >
                                    Log In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Image with rounded corners */}
                <div className="hidden lg:block lg:w-[60%] h-[768px] py-6">
                    <div className="h-full relative rounded-l-4xl overflow-hidden">
                        <img
                            src={background}
                            alt="Modern Architecture House"
                            className="w-full h-full object-cover"
                        />
                        {/* Gradient overlay to match the evening ambiance */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-purple-900/10"></div>

                        {/* Small decorative elements visible in top right */}
                        <div className="absolute top-4 right-6">
                            <div className="w-8 h-8 opacity-20">
                                <svg viewBox="0 0 24 24" className="w-full h-full text-green-400">
                                    <path fill="currentColor" d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;