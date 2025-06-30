const mergedCart = (arr: { id: number; qty: number }[]) => {
  return arr.reduce((acc, item) => {
    const existingItem = acc.find(i => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += item.quantity; // sum the quantities
    } else {
      acc.push({ ...item }); // add new item
    }
    return acc;
  }, []);
}

const totalQty = (arr: { quantity: number }[]) => {
  return arr.reduce((acc, item) => acc + item.quantity, 0);
}

const calculateTotalCost = (arr) => {
  return arr.reduce((acc, item) => acc + (item.cost * item.quantity), 0);
};

export { mergedCart, totalQty, calculateTotalCost };
