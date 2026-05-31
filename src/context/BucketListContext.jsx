import {
  createContext,
  useEffect,
  useState
} from "react";

export const BucketListContext =
  createContext();

export function BucketListProvider({
  children
}) {
  const [wishlist, setWishlist] =
    useState([]);

  const [visited, setVisited] =
    useState([]);

  useEffect(() => {
    const data =
      JSON.parse(
        localStorage.getItem(
          "bucketData"
        )
      ) || {
        wishlist: [],
        visited: []
      };

    setWishlist(data.wishlist);
    setVisited(data.visited);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "bucketData",
      JSON.stringify({
        wishlist,
        visited
      })
    );
  }, [wishlist, visited]);

  const addToWishlist =
    country => {
      if (
        !wishlist.find(
          c => c.cca3 === country.cca3
        )
      ) {
        setWishlist([
          ...wishlist,
          country
        ]);
      }
    };

  const markVisited = country => {
    if (
      !visited.find(
        c => c.cca3 === country.cca3
      )
    ) {
      setVisited([
        ...visited,
        country
      ]);
    }
  };

  return (
    <BucketListContext.Provider
      value={{
        wishlist,
        visited,
        addToWishlist,
        markVisited
      }}
    >
      {children}
    </BucketListContext.Provider>
  );
}