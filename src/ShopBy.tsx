
  interface ShopByProps {
    selectedCategory: string;
    categories: string[];
    handleChangeCategory: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  }

  const ShopBy: React.FC<ShopByProps> = ({
    selectedCategory,
    categories,
    handleChangeCategory,
  }) => {
    return (
      <div className="hidden flex-[2] items-center justify-center gap-3 lg:flex">
        <h2 className="text-white font-bold text-xl">Shop by Category: </h2>
        <div className="flex space-x-4">
          <div className="grid">
            <select
              name="category"
              onChange={(e)=>handleChangeCategory(e)}
              value={selectedCategory}
              className="col-start-1 row-start-1 appearance-auto bg-green-800 text-white p-2"
            >
              {categories.map((category, index) => (
                <option key={index} value={index}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  };


export default ShopBy;
