import React, { createContext, useContext, useState } from "react";
import useFavorites from "../hooks/useFavorites";
import useCart from "../hooks/useCart";

const FavoritesContext = createContext<ReturnType<typeof useFavorites> | null>(
  null,
);
const CartContext = createContext<ReturnType<typeof useCart> | null>(null);

// interface AuthContextType {
//   isLoggedIn: boolean;
//   user: User | null;
//   login: (user: User) => void;
//   logout: () => void;
// }

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  joinedAt?: string;
  deliveryAddress?: string;
  phone?: string;
}


interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  deliveryAddress: string;
  saveDeliveryAddress: (address: string) => void;
}


const AuthContext = createContext<AuthContextType | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const favorites = useFavorites();
  const cart = useCart();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [user, setUser] = useState<User | null>(null);

  const [deliveryAddress, setDeliveryAddress] = useState("");

  const auth = {
    isLoggedIn: !!user,
    user,
    login: (user: User) => setUser(user),
    logout: () => setUser(null),
    deliveryAddress: user?.deliveryAddress || deliveryAddress,
    saveDeliveryAddress: (address: string) => setDeliveryAddress(address),
  };
  if (!favorites.favoritesLoaded) return null;

  return (
    <AuthContext.Provider value={auth}>
      <FavoritesContext.Provider value={favorites}>
        <CartContext.Provider value={cart}>{children}</CartContext.Provider>
      </FavoritesContext.Provider>
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be inside AppProviders");
  return ctx;
};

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
