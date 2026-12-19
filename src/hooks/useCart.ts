import { useState } from "react";
import restaurants from "../data/restaurants.json";
import type { Order } from "../pages/orders";

export default function useCart() {
  const [itemCounts, setItemCounts] = useState<Record<string, number>>({});
  const [cartRestaurantId, setCartRestaurantId] = useState<string | null>(null);

  const [pending, setPending] = useState<{
    itemId: string;
    restaurantId: string;
  } | null>(null);

  const [orders, setOrders] = useState<Order[]>([]);

  const cartRestaurant = restaurants.find(
    (r) => r.id === cartRestaurantId
  );

  const pendingRestaurant =
    restaurants.find((r) => r.id === pending?.restaurantId) ?? null;

  const showCartModal = pending !== null;

  const cartItems = cartRestaurant
    ? cartRestaurant.menuSections
        .flatMap((section) => section.items)
        .filter((item) => (itemCounts[item.id] || 0) > 0)
        .map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: itemCounts[item.id],
        }))
    : [];

  const handleAddItem = (itemId: string, restaurantId: string) => {
    const cartIsEmpty = Object.keys(itemCounts).length === 0;

    if (cartIsEmpty || cartRestaurantId === restaurantId) {
      setCartRestaurantId(restaurantId);

      setItemCounts((prev) => ({
        ...prev,
        [itemId]: (prev[itemId] || 0) + 1,
      }));

      return;
    }

    setPending({ itemId, restaurantId });
  };

  const handleStartNewCart = () => {
    if (!pending) return;

    setItemCounts({ [pending.itemId]: 1 });
    setCartRestaurantId(pending.restaurantId);
    setPending(null);
  };

  const handleKeepCurrentCart = () => setPending(null);

  const removeItem = (itemId: string) => {
    setItemCounts((prev) => {
      const updated = { ...prev };

      if (updated[itemId] > 1) {
        updated[itemId] -= 1;
      } else {
        delete updated[itemId];
      }

      return updated;
    });
  };

  const increaseCartItem = (itemId: string) => {
    setItemCounts((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const placeOrder = (checkoutTotal?: number) => {
    if (!cartRestaurant || cartItems.length === 0) return;

    const now = Date.now();
    const orderId = now.toString();
    const orderNum = "#" + orderId.slice(-6);

    const arrivalDate = new Date(now + 30 * 60 * 1000);

    const estimatedTime = arrivalDate.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });

    const itemsCount = cartItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const itemsTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const calculatedTotal =
      itemsTotal + Number(cartRestaurant.deliveryFee || 0);

    const totalPrice =
      typeof checkoutTotal === "number" &&
      Number.isFinite(checkoutTotal)
        ? checkoutTotal
        : calculatedTotal;

    const newOrder: Order = {
      id: orderId,
      orderNum,
      restaurantName: cartRestaurant.name,
      restaurantImage: cartRestaurant.image,
      itemsCount,
      totalPrice,
      status: "Order confirmed",
      estimatedTime,
      items: cartItems,
    };

    setOrders((prev) => [newOrder, ...prev]);

    setItemCounts({});
    setCartRestaurantId(null);

    const nextStatuses = [
      "Preparing your food",
      "On the way",
      "Delivered",
    ];

    nextStatuses.forEach((nextStatus, index) => {
      setTimeout(() => {
        setOrders((prev) =>
          prev.map((order) =>
            order.id === orderId
              ? { ...order, status: nextStatus }
              : order
          )
        );
      }, (index + 1) * 3000);
    });
  };

  return {
    itemCounts,
    cartRestaurantId,
    cartRestaurant,
    pendingRestaurant,
    showCartModal,
    cartItems,
    orders,
    handleAddItem,
    handleStartNewCart,
    handleKeepCurrentCart,
    removeItem,
    increaseCartItem,
    placeOrder,
  };
}