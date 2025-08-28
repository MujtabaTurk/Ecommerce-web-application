import React, { useState } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("login");
  const onSubmitHandler = (e) =>{
    e.preventDefault()
  }
  return (
    <form onSubmit={()=>onSubmitHandler()} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800">
      <div className="inline-flex items-center gap-2 mt-10 mb-2">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState === "login" ? "" : <input
        type="text"
        placeholder="NAME"
        className="w-full px-3 py-2 border border-gray-800"
        required
      />}
      <input
        type="email"
        placeholder="EMAIL"
        className="w-full px-3 py-2 border border-gray-800"
        required
      />
      <input
        type="password "
        placeholder="PASSWORD"
        className="w-full px-3 py-2 border border-gray-800"
        required
      />
      <div className="flex w-full justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Forgot Your Password?</p>
        {currentState === "login" 
        ? <p className="cursor-pointer" onClick={()=>setCurrentState("sign Up")}>Create Account</p>
      : <p className="cursor-pointer" onClick={()=>setCurrentState("login")}>Login</p>}
      </div>
      <button className="bg-black text-white font-light px-8 py-2 mt-4">{currentState === "login" ? "Sign In" : "Sign Up"}</button>
    </form>
  );
};

export default Login;
