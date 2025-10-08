import React from "react";
import axios from 'axios';
 
const API = axios.create({
  url: 'http://localhost:7000'
});
 

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));
 
export default API;