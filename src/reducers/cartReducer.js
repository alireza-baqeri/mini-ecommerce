export const CART_STORAGE_KEY = "mini-ecommerce-cart";

export const initialCartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

const calculateTotals = (items) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    items,
    totalItems,
    totalPrice: Number(totalPrice.toFixed(2)),
  };
};

export const getInitialCartState = () => {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);

  if (!savedCart) return initialCartState;

  try {
    const parsedCart = JSON.parse(savedCart);
    return calculateTotals(parsedCart.items || []);
  } catch {
    return initialCartState;
  }
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

        return calculateTotals(updatedItems);
      }

      const newItem = {
        id: product.id,
        title: product.title,
        price: Number(product.price),
        image: product.image,
        quantity: 1,
      };

      return calculateTotals([...state.items, newItem]);
    }

    case "INCREASE_QTY": {
      const productId = action.payload;
      const updatedItems = state.items.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      return calculateTotals(updatedItems);
    }

    case "DECREASE_QTY": {
      const productId = action.payload;
      const updatedItems = state.items
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

      return calculateTotals(updatedItems);
    }

    case "REMOVE_FROM_CART": {
      const productId = action.payload;
      const updatedItems = state.items.filter((item) => item.id !== productId);
      return calculateTotals(updatedItems);
    }

    case "CLEAR_CART":
      return initialCartState;

    default:
      return state;
  }
}
