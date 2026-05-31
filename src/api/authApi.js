import axios from "axios";

const BASE_URL = "https://reqres.in/api";

export const login = async (email, password) => {
  const response = await axios.post(
    `${BASE_URL}/login`,
    {
      email,
      password,
    }
  );

  return response.data;
};

export const register = async (
  email,
  password
) => {
  const response = await axios.post(
    `${BASE_URL}/register`,
    {
      email,
      password,
    }
  );

  return response.data;
};