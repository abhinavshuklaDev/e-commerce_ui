import api from "./api";

export const addToCart = (productId, quantity = 1) =>
  api.post("/cart", {
    productId,
    quantity,
  });

export const getCart = () => api.get("/cart");

export const updateQuantity = (id, quantity) =>
  api.put(`/cart/${id}?quantity=${quantity}`);

export const removeFromCart = (id) =>
  api.delete(`/cart/${id}`);
