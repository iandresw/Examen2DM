import axios from "axios";

const API_URL = "http://localhost:3000"; // tu json-server o backend

export const getProductos = async () => {
  const res = await axios.get(`${API_URL}/productos`);
  return res.data;
};

export const addProducto = async (producto: any) => {
  const res = await axios.post(`${API_URL}/productos`, producto);
  return res.data;
};

export const deleteProducto = async (id: number) => {
  await axios.delete(`${API_URL}/productos/${id}`);
};
