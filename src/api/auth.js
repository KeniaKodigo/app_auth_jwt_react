import axios from "axios";

const URL = 'https://dummyjson.com';

// LOGIN: envía usuario y contraseña y guarda el token
export const login = async (username, password) => {
    const response = await axios.post(`${URL}/auth/login`, {
        username,
        password,
    });

    // Guardamos el token para usarlo después
    sessionStorage.setItem('token', response.data.accessToken);

    return response.data;
};


// PERFIL: envía el token para obtener los datos del usuario
export const getPerfil = async () => {
    const token = sessionStorage.getItem('token');

    const response = await axios.get(`${URL}/auth/me`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};