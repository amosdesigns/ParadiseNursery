import { useState } from "react";
import ProductList from "./ProductList";
import AboutUs from "./AboutUs";

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    console.log("Get Started clicked");
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      <div
        className={`flex flex-row ${
          showProductList ? "hidden" : ""
        }`}
      >
        <div className="flex flex-col items-center justify-center h-screen w-[30%] p-8">
          <h1 className="font-bold text-sans text-white text-6xl">
            Welcome To <br />
            Paradise Nursery
          </h1>

          <p className="font-sans text-lg text-white">
            Where Green Meets Serenity
          </p>
          <button
            className="bg-green-950 text-white p-4 rounded mt-4 hover:bg-green-700 transition-colors duration-300 "
            onClick={handleGetStartedClick}
          >
            Get Started
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-screen-[50%] mt-16 mb-16 w-[60%] text-white p-8 backdrop-blur-xl">
          <AboutUs />
        </div>
      </div>

      <div
        className={`product-list-container ${showProductList ? "" : "hidden"}`}
      >
        <ProductList onHomeClick={handleHomeClick} />
      </div>
    </div>
  );
}

export default App;
