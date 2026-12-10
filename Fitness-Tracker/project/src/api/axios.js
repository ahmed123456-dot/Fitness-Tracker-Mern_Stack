 import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://fitness-tracker-mern-stack.vercel.app/api',  
  withCredentials: true
});

export default instance;
