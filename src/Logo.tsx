import React from "react";

const Logo = () => {
  return (
    <div className="flex-1">
      <a href="/" className="flex items-center space-x-2 no-underline">
        <img
          src="/src/assets/plant-icon-34793.png"
          alt="logo"
          width={80}
          height={80}
          className="rounded-full w-25 h-25 bg-green-700 p-1 hover:bg-green-300  border-width-2 border-white border-solid"
        />

        <div className="flex flex-col space-x-2">
          <h1 className="text-white font-bold text-3xl">Paradise Nursery</h1>
          <i className="text-orange-600 font-extrabold">Where Green Meets Serenity</i>
        </div>
      </a>
    </div>
  );
};

export default Logo;
