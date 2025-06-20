
import Logo from "./Logo";
import ShopBy from "./ShopBy";
import CartButton from "./CartButton";

const NarBar = ({
  count,
  handleCartClick,
  selectedCategory,
  categories,
  handleChangeCategory,
}) => {
  return (
    <nav className="flex bg-green-900 p-9 min-w-full fixed group left-0 right-0 top-0 z-[501] h-24 border-b border-gray-900 bg-opacity-[0.875] shadow-2xl width-before-scroll-bar">
      <Logo />
      <ShopBy
        selectedCategory={selectedCategory}
        categories={categories}
        handleChangeCategory={handleChangeCategory}
      />
      <CartButton count={count} handleCartClick={handleCartClick} />
    </nav>
  );
};

export default NarBar;
