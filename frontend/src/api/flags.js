import axios from "axios";

const API_URL = "http://localhost:5000/api/flags";

export const getFlags = () => axios.get(API_URL);
export const getFlagByKey = (key) => axios.get(`${API_URL}/${key}`);
export const updateFlag = (key, data) => axios.put(`${API_URL}/${key}`, data);
export const createFlag = (data) => axios.post(API_URL, data);
export const deleteFlag = (key) => axios.delete(`${API_URL}/${key}`);
