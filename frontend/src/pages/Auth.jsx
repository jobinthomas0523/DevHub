import React from 'react'
import { GoogleLogin } from '@react-oauth/google'
import IMG1 from '../assets/img3.jfif'
import { Button, Card, TextInput } from 'flowbite-react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";
import { registerAPI, loginAPI } from "../services/allAPIs";
import axios from 'axios'

const Auth = ({ register }) => {

  const navigate = useNavigate();

  // STATE
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState("developer");

  // REGISTER
  const handleRegister = async () => {

    if (!name || !email || !password) {

      alert("Please fill all fields");

      return;
    }

    try {

      const result = await registerAPI({

        name,
        email,
        password,
        role,

      });

      if (result.status === 201) {

        alert("Registered Successfully");

        localStorage.setItem(
          "token",
          result.data.token
        );

        navigate("/login");

      } else {

        alert(result.response?.data?.message);
      }

    } catch (err) {

      console.log(err);

      alert("Registration Failed");
    }
  };


  // LOGIN
  const handleLogin = async () => {

    if (!email || !password) {

      alert("Please fill all fields");

      return;
    }

    try {

      const result = await loginAPI({

        email,
        password

      });

      if (result && result.status === 200) {

        alert("Login Successful");

        // SAVE TOKEN
        localStorage.setItem(
          "token",
          result.data.token
        );

        // SAVE USER
        localStorage.setItem(
          "user",
          JSON.stringify(result.data.user)
        );

        const role = result.data.user.role;

        // ROLE NAVIGATION
        if (role === "admin") {

          navigate("/admin-dashboard");

        } else if (role === "expert") {

          navigate("/expert/dashboard");

        } else {

          navigate("/dashboard");
        }

      } else {

        alert("Login Failed");
      }

    } catch (err) {

      console.log(err);

      alert("Invalid Credentials");
    }
  };


  // GOOGLE LOGIN
  const handleGoogleLogin = async (credentialResponse) => {

    try {

      const result = await axios.post(

        "http://localhost:3000/api/users/google-login",

        {
          credential: credentialResponse.credential,

          // SEND ROLE
          role: role
        }

      );

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        result.data.token
      );

      // SAVE USER
      localStorage.setItem(
        "user",
        JSON.stringify(result.data.user)
      );

      alert("Google Login Successful");

      const userRole = result.data.user.role;

      // ROLE NAVIGATION
      if (userRole === "admin") {

        navigate("/admin-dashboard");

      } else if (userRole === "expert") {

        navigate("/expert/dashboard");

      } else {

        navigate("/dashboard");
      }

    } catch (err) {

      console.log("GOOGLE ERROR:", err);

console.log(err.response);

console.log(err.message);

      alert("Google Login Failed");
    }
  };


  return (

    <div className='min-h-screen flex items-center justify-center bg-[#eeeeee]'>

      {/* MAIN CONTAINER */}
      <div
        className='
          w-[90%]
          max-w-[1350px]
          h-[720px]
          bg-[#d9d9d9]
          rounded-2xl
          shadow-2xl
          flex
          overflow-hidden
        '
      >

        {/* LEFT IMAGE */}
        <motion.img

          key={register ? "register-img" : "login-img"}

          src={IMG1}

          alt=""

          initial={{ scale: 1.1, opacity: 0 }}

          animate={{ scale: 1, opacity: 1 }}

          transition={{ duration: 0.6 }}

          className='
            w-[60%]
            h-full
            object-cover
          '
        />



        {/* RIGHT SIDE */}
        <div
          className='
            w-[40%]
            flex
            flex-col
            justify-center
            items-center
            px-10
          '
        >

          {/* TITLE */}
          <h1
            className='
              text-5xl
              font-bold
              text-black
              mb-8
            '
          >
            DevHub+
          </h1>


          {/* REGISTER */}
          {register ? (

            <motion.div

              key="register"

              initial={{ x: 200, opacity: 0 }}

              animate={{ x: 0, opacity: 1 }}

              exit={{ x: -200, opacity: 0 }}

              transition={{ duration: 0.4 }}

            >

              <Card
                className='
                  bg-[#14B8A4]
                  text-black
                  shadow-2xl
                  w-[430px]
                  rounded-2xl
                  border-none
                '
              >

              

                {/* TITLE */}
                <h1 className='text-3xl font-bold text-center mb-2'>

                  Register Now

                </h1>

                  {/* ROLE SELECT */}
                <div className="mb-4">

                  <p className="text-lg font-semibold text-center mb-3">

                    Select Role

                  </p>

                  <div className="flex gap-3">


                    {/* DEVELOPER */}
                    <div

                      onClick={() => setRole("developer")}

                      className={`

                        flex-1
                        p-3
                        rounded-xl
                        border-2
                        cursor-pointer
                        text-center
                        font-semibold
                        transition-all
                        duration-300

                        ${

                          role === "developer"

                            ? "bg-white text-black border-black scale-105 shadow-lg"

                            : "bg-[#3B82F6] text-white border-transparent hover:scale-105"

                        }

                      `}
                    >

                      👨‍💻 Developer

                    </div>



                    {/* EXPERT */}
                    <div

                      onClick={() => setRole("expert")}

                      className={`

                        flex-1
                        p-3
                        rounded-xl
                        border-2
                        cursor-pointer
                        text-center
                        font-semibold
                        transition-all
                        duration-300

                        ${

                          role === "expert"

                            ? "bg-white text-black border-black scale-105 shadow-lg"

                            : "bg-[#3B82F6] text-white border-transparent hover:scale-105"

                        }

                      `}
                    >

                      🧠 Expert

                    </div>

                  </div>

                </div>



                {/* FORM */}
                <div className='flex flex-col gap-4 mt-4'>

                  <TextInput

                    type="text"

                    placeholder="Enter your username"

                    onChange={(e) => setName(e.target.value)}

                  />

                  <TextInput

                    type="email"

                    placeholder="Enter your Email"

                    onChange={(e) => setEmail(e.target.value)}

                  />

                  <TextInput

                    type="password"

                    placeholder="Enter your password"

                    onChange={(e) => setPassword(e.target.value)}

                  />


                  {/* REGISTER BUTTON */}
                  <Button

                    onClick={handleRegister}

                    className='
                      bg-[#047857]
                      hover:bg-[#065f46]
                      text-white
                      font-semibold
                      rounded-xl
                    '
                  >

                    Register

                  </Button>



                  {/* GOOGLE LOGIN */}
                  <div className='mt-4 flex flex-col items-center gap-3'>


                    {/* DIVIDER */}
                    <div className='flex items-center w-full gap-3'>

                      <div className='flex-1 h-[1px] bg-gray-400'></div>

                      <p className='text-sm text-gray-700'>
                        OR
                      </p>

                      <div className='flex-1 h-[1px] bg-gray-400'></div>

                    </div>



                    {/* GOOGLE BUTTON */}
                    <GoogleLogin

                     onSuccess={(credentialResponse) => {

  console.log("GOOGLE SUCCESS");

  console.log(credentialResponse);

  handleGoogleLogin(credentialResponse);

}}

                      onError={() => {

                        console.log("Login Failed");
                      }}

                    />
                    


                    {/* ROLE INFO */}
                    <p className='text-xs text-gray-700'>

                      Continue as:

                      <span className='font-bold ml-1 text-black'>

                        {role === "developer"
                          ? "Developer"
                          : "Expert"}

                      </span>

                    </p>

                  </div>


                  {/* LOGIN LINK */}
                  <p className="text-center text-sm mt-2">

                    Already a member?{" "}

                    <Link
                      to="/login"
                      className="text-white font-semibold"
                    >
                      Login
                    </Link>

                  </p>

                </div>

              </Card>

            </motion.div>

          ) : (

            /* LOGIN */

            <motion.div

              key="login"

              initial={{ x: -200, opacity: 0 }}

              animate={{ x: 0, opacity: 1 }}

              exit={{ x: 200, opacity: 0 }}

              transition={{ duration: 0.4 }}

            >

              <Card
                className='
                  bg-[#14B8A4]
                  text-black
                  shadow-2xl
                  w-[430px]
                  rounded-2xl
                  border-none
                '
              >

                {/* TITLE */}
                <h1 className='text-3xl font-bold text-center mb-4'>

                  Login Now

                </h1>


                {/* ROLE SELECT */}
                <div className="mb-4">

                  <p className="text-lg font-semibold text-center mb-3">

                    Select Role

                  </p>

                  <div className="flex gap-3">


                    {/* DEVELOPER */}
                    <div

                      onClick={() => setRole("developer")}

                      className={`

                        flex-1
                        p-3
                        rounded-xl
                        border-2
                        cursor-pointer
                        text-center
                        font-semibold
                        transition-all
                        duration-300

                        ${

                          role === "developer"

                            ? "bg-white text-black border-black scale-105 shadow-lg"

                            : "bg-[#3B82F6] text-white border-transparent hover:scale-105"

                        }

                      `}
                    >

                      👨‍💻 Developer

                    </div>



                    {/* EXPERT */}
                    <div

                      onClick={() => setRole("expert")}

                      className={`

                        flex-1
                        p-3
                        rounded-xl
                        border-2
                        cursor-pointer
                        text-center
                        font-semibold
                        transition-all
                        duration-300

                        ${

                          role === "expert"

                            ? "bg-white text-black border-black scale-105 shadow-lg"

                            : "bg-[#3B82F6] text-white border-transparent hover:scale-105"

                        }

                      `}
                    >

                      🧠 Expert

                    </div>

                  </div>

                </div>



                {/* FORM */}
                <div className='flex flex-col gap-4 mt-2'>

                  <TextInput

                    type="email"

                    placeholder="Enter your Email"

                    onChange={(e) => setEmail(e.target.value)}

                  />

                  <TextInput

                    type="password"

                    placeholder="Enter your password"

                    onChange={(e) => setPassword(e.target.value)}

                  />


                  {/* LOGIN BUTTON */}
                  <Button

                    onClick={handleLogin}

                    className='
                      bg-[#047857]
                      hover:bg-[#065f46]
                      text-white
                      font-semibold
                      rounded-xl
                    '
                  >

                    Login

                  </Button>



                  {/* GOOGLE LOGIN */}
                  <div className='mt-4 flex flex-col items-center gap-3'>


                    {/* DIVIDER */}
                    <div className='flex items-center w-full gap-3'>

                      <div className='flex-1 h-[1px] bg-gray-400'></div>

                      <p className='text-sm text-gray-700'>
                        OR
                      </p>

                      <div className='flex-1 h-[1px] bg-gray-400'></div>

                    </div>


                    {/* GOOGLE BUTTON */}
                    <GoogleLogin

                      onSuccess={handleGoogleLogin}

                      onError={() => {

                        console.log("Login Failed");
                      }}

                    />


                    {/* ROLE INFO */}
                    <p className='text-xs text-gray-700'>

                      Continue as:

                      <span className='font-bold ml-1 text-black'>

                        {role === "developer"
                          ? "Developer"
                          : "Expert"}

                      </span>

                    </p>

                  </div>


                  {/* REGISTER LINK */}
                  <p className="text-center text-sm mt-2">

                    New here?{" "}

                    <Link
                      to="/register"
                      className="text-white font-semibold"
                    >
                      Register
                    </Link>

                  </p>

                </div>

              </Card>

            </motion.div>

          )}

        </div>

      </div>

    </div>
  )
}

export default Auth;