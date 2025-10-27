import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL ? `${process.env.REACT_APP_API_URL}/portfolio` : "http://localhost:8080/portfolio";

export const getPortfolio = async (username) => {
 try {
  const token = localStorage.getItem('token');
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const params = username ? { username } : {};
  const response = await axios.get(API_URL, { headers, params });
  return response.data;
 } catch (error) {
  return { username: "", aboutSection: "", projectsSection: "", contactSection: "" };
 }
};

export const savePortfolio = async (portfolio, token) => {
 try {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const response = await axios.post(API_URL, portfolio, { headers });
  return response.data;
 } catch (error) {
  return portfolio;
 }
};

