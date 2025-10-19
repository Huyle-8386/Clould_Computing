import axios from 'axios';

const api = axios.create({
  baseURL: 'https://recipe-share.duckdns.org/api', // backend bạn đang chạy
});

export default api;
