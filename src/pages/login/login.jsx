import React, { useState } from 'react';
import { ArrowLeft, Home, Mail, Eye, EyeOff } from 'lucide-react';
import logo from '../../assets/logo.png'
import background from '../../assets/img.png'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { doSignInWithEmailPassword, doSignInWithGoogle } from '../../Services/auth';
import { useAuth } from '../../context/authcontex';
import Swal from 'sweetalert2';
const Logininterface = () => {
  const { userLoggedIn } = useAuth()
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSigningin, setisSigningin] = useState(false);
  const [email, setemail] = useState();
  const [password, setpassword] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('working')
    if (!isSigningin) {
      setisSigningin(true);
      localStorage.setItem('token', JSON.stringify('userlogin'));

      const res = await doSignInWithEmailPassword(email, password).catch(err => setTimeout(() => {
        Swal.fire({
          title: "Login failed",
          text: "Sign up first to continue!",
          icon: "error"
        });
      }, 2000))
      setTimeout(() => {
        navigate('/');
        Swal.fire({
          title: "Login successfull!",
          text: "You successfully logged In!",
          icon: "success"
        });
      }, 1000);

    }
  };
  const ongooglesignin = async () => {

    if (!isSigningin) {
      setisSigningin(true);
      localStorage.setItem('token', JSON.stringify('userlogin'));
      doSignInWithGoogle().catch(err => {
        console.log(err)

      })
      setTimeout(() => {
        navigate('/');
        Swal.fire({
          title: "Login successfull!",
          text: "You successfully logged In!",
          icon: "success"
        });
      }, 1000);
    }
  }


  return (
    <div className="min-h-screen bg-white ">
      {userLoggedIn && (<Navigate to={'/'} replace={true} />)}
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
        <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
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
          <div className=" px-2 py-18 w-[80%]" onSubmit={handleSubmit}>
            <div className="">
              {/* Title - Exact font size and weight */}
              <h1 className="text-[34px] font-bold text-[#1E1E1E] mb-6 text-center">Log In</h1>

              <form className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-[18px] font-medium text-[#000000] mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => {
                        setemail(e.target.value)
                      }}
                      placeholder="Enter Your Email Id"
                      className="w-full px-4 py-4.5 border border-[#1E3A8A] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm placeholder-gray-400 shadow-md shadow-[#00000029]"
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
                      value={password}
                      onChange={(e) => {
                        setpassword(e.target.value)
                      }}
                      placeholder="Enter Your Password"
                      className="w-full px-4 py-4.5 border border-[#1E3A8A] rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm placeholder-gray-400 shadow-md shadow-[#00000029]"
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

                {/* Remember Me & Forgot Password Row */}
                <div className="flex items-center justify-between mt-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">Remember Me</span>
                  </label>
                  <button className="text-sm text-red-500 hover:text-red-600 font-medium">
                    Forgot Password?
                  </button>
                </div>

                {/* Log In Button - Exact styling */}
                <div className='w-full flex justify-center'>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-[80%] mx-auto relative left-0 right-0 bg-[#1E3A8A] text-white py-3 px-4 rounded-[50px] font-medium hover:bg-blue-700 transition-colors text-[24px] mt-3  drop-shadow-[#00000029] drop-shadow-md"
                  >
                    Log In
                  </button>
                </div>

              </form>

              {/* Divider */}
              <div className="flex items-center my-8">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="px-4 text-sm text-gray-500 bg-white">OR CONTINUE WITH</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              {/* Social Login Buttons */}
              <div className="flex justify-center space-x-6 mb-8">
                {/* Apple Button */}
                <button className="w-12 h-12 bg-black rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                </button>

                {/* Facebook Button */}
                <button className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </button>

                {/* Google Button */}
                <button className="w-12 h-12 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors" onClick={ongooglesignin}>
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </button>
              </div>

              {/* Create Account Link - Exact positioning */}
              <p className="text-center text-gray-600 text-[16px]">
                Doesn't have an account?{' '}
                <Link to={'/signup'} className="text-blue-600 hover:text-blue-700 font-medium">
                  Create One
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

export default Logininterface;