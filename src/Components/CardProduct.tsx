
const CardProduct = ({
  name,
  image,
  description,
  cost,
  index,
  handleAddToCart,
} ) => {
  const item = {
    name: name,
    image: image,
    quantity: 1,
    description: description,
    cost: cost,
    id: index,
  };
  return (
    <div key={index} className="max-w-sm rounded overflow-hidden  bg-amber-100">
      <div className="overflow-clip">
        <img
          src={image}
          alt={name}
          className="h-48 w-96 object-none object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="px-6 py-4">
        <h3 className="font-bold text-xl mb-2">{name}</h3>
        <p className="text-gray-700 text-base">{description}</p>
        <p className="text-gray-700 font-bold text-xl">${cost}</p>
      </div>
      <div className="px-6 pt-4 pb-4">
        <button
          className="flex flex-col items-center w-full bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full shadow-lg"
          onClick={() => handleAddToCart( item )}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CardProduct;
