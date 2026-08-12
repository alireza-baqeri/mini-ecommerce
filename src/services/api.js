const BASE_URL = "https://fakestoreapi.com";

const checkResponse = async (response) => {
  if (!response.ok) {
    throw new Error("Something went wrong while fetching data.");
  }

  return response.json();
};

export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  return checkResponse(response);
};

export const fetchProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  return checkResponse(response);
};
