import axios from "axios";

const API_URL = "https://localhost:5001/api/users";

export const getUsers = () => axios.get(API_URL);
export const addUser = (user) => axios.post(API_URL, user);