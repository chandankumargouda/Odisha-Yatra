
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  toggleFavouriteAPI,
  getMyFavouritesAPI,
} from "../services/favourite.api";

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState([]);
  const [loadingFavourites, setLoadingFavourites] = useState(true);

  // Load saved favourites from MongoDB
  useEffect(() => {
    let isMounted = true;

    const loadFavourites = async () => {
      try {
        const data = await getMyFavouritesAPI();

        if (!isMounted) return;

        const favouriteIds = (data.favorites || []).map(
          (item) => item.placeId
        );

        setFavourites([...new Set(favouriteIds)]);
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error("Failed to load favourites:", error);
        }
      } finally {
        if (isMounted) {
          setLoadingFavourites(false);
        }
      }
    };

    loadFavourites();

    return () => {
      isMounted = false;
    };
  }, []);

  // Add or remove a favourite
  const toggleFavourite = async (placeId, placeSource = "static") => {
    const wasFavourite = favourites.includes(placeId);

    // Optimistic UI update
    setFavourites((current) =>
      wasFavourite
        ? current.filter((id) => id !== placeId)
        : [...current, placeId]
    );

    try {
      const response = await toggleFavouriteAPI({
        placeId,
        placeSource,
      });

      // Sync UI with actual backend response
      setFavourites((current) => {
        if (response.isFavorite) {
          return current.includes(placeId)
            ? current
            : [...current, placeId];
        }

        return current.filter((id) => id !== placeId);
      });

      return response;
    } catch (error) {
      // Restore previous state if API fails
      setFavourites((current) => {
        if (wasFavourite) {
          return current.includes(placeId)
            ? current
            : [...current, placeId];
        }

        return current.filter((id) => id !== placeId);
      });

      if (error.response?.status === 401) {
        alert("Please login to save your favourite destinations.");
      } else {
        console.error("Favourite update failed:", error);
        alert("Unable to update favourite. Please try again.");
      }

      return null;
    }
  };

  return (
    <FavouritesContext.Provider
      value={{
        favourites,
        toggleFavourite,
        loadingFavourites,
      }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);

  if (!context) {
    throw new Error(
      "useFavourites must be used inside FavouritesProvider"
    );
  }

  return context;
}
