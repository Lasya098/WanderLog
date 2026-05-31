import axios from "axios";

const BASE_URL =
  "https://restcountries.com/v3.1";

export const getAllCountries = async () => {
  const response = await axios.get(
    `${BASE_URL}/all?fields=name,flags,population,capital,region,cca3`
  );

  return response.data;
};

export const getCountryByCode = async (
  code
) => {
  const response = await axios.get(
    `${BASE_URL}/alpha/${code}`
  );

  return response.data[0];
};