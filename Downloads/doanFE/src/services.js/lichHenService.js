import axios from 'axios';

const API = 'http://localhost:5000/api/lichhen';

export const layTatCaLichHen = () => axios.get(API);
export const layLichHenTheoId = (id) => axios.get(`${API}/${id}`);export const taoLichHen = (data) => axios.post(API, data);
export const capNhatTrangThai = (id, trangThai) => axios.put(`${API}/${id}`, { TrangthaiLH: trangThai });
export const xoaLichHen = (id) => axios.delete(`${API}/${id}`);
