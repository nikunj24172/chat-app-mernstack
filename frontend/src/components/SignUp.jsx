import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiLock, FiAtSign, FiEye, FiEyeOff } from "react-icons/fi";
import axiosConfig from "../api/axiosInstance";
import axios from "axios";
import toast from "react-hot-toast";

const SignUp = () => {
  const [user, setUser] = useState({
    fullName: "",
    userName: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const navigate = useNavigate();
  const handleCheckbox = (gender) => {
    setUser({ ...user, gender });
  };
  // ==========================================
  // Handle Gender Selection
  // ==========================================

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosConfig.post("/api/v1/user/register", user);

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
      console.log(error);
    }
    setUser({
      fullName: "",
      userName: "",
      password: "",
      confirmPassword: "",
      gender: "",
    });
  };
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-[#030712]
        px-4
        py-8
        sm:px-6
        lg:px-8
      "
    >
      {/* glow effect */}
      <div
        className="
          absolute
          left-[-120px]
          top-[-120px]
          h-[260px]
          w-[260px]
          rounded-full
          bg-indigo-500/30
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-[-120px]
          right-[-120px]
          h-[260px]
          w-[260px]
          rounded-full
          bg-cyan-500/20
          blur-3xl
        "
      />

      {/* container */}
      <div
        className="
          relative
          grid
          w-full
          max-w-6xl
          overflow-hidden
          rounded-[32px]
          border
          border-white/10
          bg-white/5
          shadow-[0_8px_50px_rgba(0,0,0,0.45)]
          backdrop-blur-2xl

          lg:grid-cols-2
        "
      >
        {/* left section */}
        <div
          className="
            hidden
            flex-col
            justify-center
            border-r
            border-white/10
            bg-gradient-to-br
            from-indigo-600/20
            via-indigo-500/10
            to-transparent
            p-12

            lg:flex
          "
        >
          <div>
            <div
              className="
                mb-6
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                bg-indigo-500/20
                ring-1
                ring-indigo-500/30
              "
            >
              <FiUser className="text-4xl text-indigo-400" />
            </div>

            <h1
              className="
                text-5xl
                font-black
                leading-tight
                text-white
              "
            >
              Welcome to
              <span className="block text-indigo-400">ChatSphere</span>
            </h1>

            <p
              className="
                mt-6
                max-w-md
                text-base
                leading-relaxed
                text-gray-400
              "
            >
              Connect instantly with friends and teams using a beautiful modern
              real-time chat experience.
            </p>
          </div>
        </div>

        {/* right section */}
        <div
          className="
            w-full
            p-6
            sm:p-8
            md:p-10
            lg:p-12
          "
        >
          {/* mobile logo */}
          <div className="mb-8 text-center lg:hidden">
            <div
              className="
                mx-auto
                mb-4
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-indigo-500/20
              "
            >
              <FiUser className="text-3xl text-indigo-400" />
            </div>

            <h1
              className="
                text-3xl
                font-extrabold
                text-white
              "
            >
              Create Account
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Join and start chatting instantly
            </p>
          </div>

          {/* desktop heading */}
          <div className="mb-8 hidden lg:block">
            <h2
              className="
                text-4xl
                font-extrabold
                tracking-tight
                text-white
              "
            >
              Create Account
            </h2>

            <p className="mt-3 text-gray-400">Fill the details to continue</p>
          </div>

          {/* form */}
          <form className="space-y-5" onSubmit={onSubmitHandler}>
            {/* full name */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-gray-300
                "
              >
                Full Name
              </label>

              <div className="relative">
                <FiUser
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type="text"
                  name="fullName"
                  value={user.fullName}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      fullName: e.target.value,
                    })
                  }
                  placeholder="Enter full name"
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/10
                    py-3.5
                    pl-12
                    pr-4
                    text-sm
                    text-white
                    outline-none
                    transition-all
                    placeholder:text-gray-500
                    hover:bg-white/[0.08]
                    focus:border-indigo-500
                    focus:bg-white/[0.07]
                    focus:ring-4
                    focus:ring-indigo-500/20
                  "
                />
              </div>
            </div>

            {/* username */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-gray-300
                "
              >
                Username
              </label>

              <div className="relative">
                <FiAtSign
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type="text"
                  value={user.userName}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      userName: e.target.value,
                    })
                  }
                  placeholder="Choose username"
                  name="userName"
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/10
                    py-3.5
                    pl-12
                    pr-4
                    text-sm
                    text-white
                    outline-none
                    transition-all
                    placeholder:text-gray-500
                    hover:bg-white/[0.08]
                    focus:border-indigo-500
                    focus:bg-white/[0.07]
                    focus:ring-4
                    focus:ring-indigo-500/20
                  "
                />
              </div>
            </div>

            {/* password */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-gray-300
                "
              >
                Password
              </label>

              <div className="relative">
                <FiLock
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={user.password}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      password: e.target.value,
                    })
                  }
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/10
                    py-3.5
                    pl-12
                    pr-12
                    text-sm
                    text-white
                    outline-none
                    transition-all
                    placeholder:text-gray-500
                    hover:bg-white/[0.08]
                    focus:border-indigo-500
                    focus:bg-white/[0.07]
                    focus:ring-4
                    focus:ring-indigo-500/20
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    transition-all
                    hover:text-white
                  "
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>
            <div>
              <label
                className="
                mb-2
                block
                text-sm
                font-medium
                text-gray-300
              "
              >
                Confirm Password
              </label>

              <input
                value={user.confirmPassword}
                onChange={(e) =>
                  setUser({
                    ...user,
                    confirmPassword: e.target.value,
                  })
                }
                type="password"
                placeholder="Confirm password"
                className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/10
                px-4
                py-3
                text-sm
                text-white
                outline-none
                transition-all
                placeholder:text-gray-400
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-500/20
              "
              />
            </div>

            {/* gender */}
            {/* gender */}
            <div>
              <label
                className="
      mb-3
      block
      text-sm
      font-medium
      text-gray-300
    "
              >
                Gender
              </label>

              <div className="grid grid-cols-2 gap-4">
                {/* male */}
                <label
                  className="
        flex
        cursor-pointer
        items-center
        gap-3
        rounded-2xl
        border
        border-white/10
        bg-white/5
        px-4
        py-3.5
        transition-all
        hover:bg-white/10
      "
                >
                  <input
                    type="radio"
                    checked={user.gender === "male"}
                    onChange={() => handleCheckbox("male")}
                    name="gender"
                    value="male"
                    className="
          h-4
          w-4
          accent-indigo-500
        "
                  />

                  <span
                    className="
          text-sm
          font-medium
          text-gray-300
        "
                  >
                    Male
                  </span>
                </label>

                {/* female */}
                <label
                  className="
        flex
        cursor-pointer
        items-center
        gap-3
        rounded-2xl
        border
        border-white/10
        bg-white/5
        px-4
        py-3.5
        transition-all
        hover:bg-white/10
      "
                >
                  <input
                    type="radio"
                    checked={user.gender === "female"}
                    onChange={() => handleCheckbox("female")}
                    name="gender"
                    value="female"
                    className="
          h-4
          w-4
          accent-pink-500
        "
                  />

                  <span
                    className="
          text-sm
          font-medium
          text-gray-300
        "
                  >
                    Female
                  </span>
                </label>
              </div>
            </div>

            {/* submit */}
            <button
              type="submit"
              className="
                group
                relative
                mt-2
                w-full
                overflow-hidden
                rounded-2xl
                bg-indigo-600
                py-3.5
                font-semibold
                text-white
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:bg-indigo-500
                active:scale-[0.98]
              "
            >
              <span
                className="
                  absolute
                  inset-0
                  translate-x-[-100%]
                  bg-gradient-to-r
                  from-transparent
                  via-white/20
                  to-transparent
                  transition-transform
                  duration-700
                  group-hover:translate-x-[100%]
                "
              />

              <span className="relative z-10">Create Account</span>
            </button>
          </form>

          {/* footer */}
          <p
            className="
              mt-7
              text-center
              text-sm
              text-gray-400
            "
          >
            Already have an account?{" "}
            <Link
              to="/login"
              className="
                font-semibold
                text-indigo-400
                transition-all
                hover:text-indigo-300
              "
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
