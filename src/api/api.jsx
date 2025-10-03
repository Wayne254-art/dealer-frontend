import axios from 'axios'
// const local = 'http://192.168.1.103:8081'
const local = 'https://commercial-dealer-backend.onrender.com'

const api = axios.create({
    baseURL: `${local}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
})

export default api