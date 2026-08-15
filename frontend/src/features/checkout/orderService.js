import { getToken } from "../auth/authService";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "https://ecommercestore-frontend-backend.onrender.com";

export const placeOrder = async (products) => {
  const token = getToken();

  if (!token) {
    throw new Error("You must be logged in to place an order.");
  }

  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ products }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to place order. Please try again.");
  }

  return data.data;
};

export const getMyOrders = async () => {
  const token = getToken();

  if (!token) {
    throw new Error("You must be logged in to view your orders.");
  }

  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch orders.");
  }

  return data.data;
};
