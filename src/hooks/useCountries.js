import {
  useEffect,
  useState
} from "react";

import {
  getCountries
} from "../api/countriesApi";

export default function useCountries() {
  const [countries, setCountries] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function load() {
      try {
        const data =
          await getCountries();

        setCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return {
    countries,
    loading,
    error
  };
}