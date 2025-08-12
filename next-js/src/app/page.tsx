import React from "react";
import Header from "./components/Header";

const Page = () => {
  return (
    <div className="flex justify-center items-center flex-col min-h-screen bg-gradient-to-tr from-[#2d1f46] to-[#1e1430] p-6">

      <Header />
      <div className="w-full max-w-[1892px] mx-auto bg-[#FFFFFF0A] border-2 rounded-[20px] border-[#0A0D17BD] h-[576px] relative overflow-hidden">
        
        {/* Galaxy Glow */}
        <div className="absolute top-10 left-10 w-[220px] h-[220px] rounded-full blur-[160px] bg-pink-500/40" />
        <div className="absolute top-10 right-10 w-[200px] h-[200px] rounded-full blur-[150px] bg-purple-400/40" />
        <div className="absolute bottom-10 left-1/4 w-[240px] h-[240px] rounded-full blur-[180px] bg-pink-400/40" />

        {/* Content */}
        
      </div>

      
    </div>
  );
};

export default Page;
