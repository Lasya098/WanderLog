import { useContext } from "react";
import { BucketListContext } from "../../context/BucketListContext";

export default function ActionButtons({
  country,
}) {
  const {
    addToWishlist,
    markVisited,
  } = useContext(BucketListContext);

  return (
    <>
      <button
        onClick={() =>
          addToWishlist(country)
        }
      >
        Add To Bucket List
      </button>

      <button
        onClick={() =>
          markVisited(country)
        }
      >
        Mark Visited
      </button>
    </>
  );
}