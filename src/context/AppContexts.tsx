import React, { createContext, useContext } from "react";
import useFavorites from "../hooks/useFavorites";
import useCart from "../hooks/useCart";

const FavoritesContext = createContext<ReturnType<typeof useFavorites> | null>(null);
const CartContext = createContext<ReturnType<typeof useCart> | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const favorites = useFavorites();
  const cart = useCart();

  if (!favorites.favoritesLoaded) return null;

  return (
    <FavoritesContext.Provider value={favorites}>
      <CartContext.Provider value={cart}>{children}</CartContext.Provider>
    </FavoritesContext.Provider>
  );
}

export const useFavoritesContext = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavoritesContext must be inside AppProviders");
  return ctx;
};

export const useCartContext = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartContext must be inside AppProviders");
  return ctx;
};