import React, { createContext, useState, useContext } from 'react';

// 1. Crear el Contexto
export const CartContext = createContext();

// 2. Crear el Proveedor (Componente que envuelve la app)
export function CartProvider({ children }) {
    // El estado del carrito será un array de objetos de producto
    const [cart, setCart] = useState([]);

    // Función para agregar un producto al carrito
    const addToCart = (product) => {
        setCart(prevCart => {
            // Verificar si el producto ya existe en el carrito
            const existingItem = prevCart.find(item => item.id === product.id);

            if (existingItem) {
                // Si existe, aumentar solo la cantidad
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // Si no existe, agregarlo con una cantidad de 1
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };
    
    // Función para eliminar un producto
    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    // Función para cambiar la cantidad de un producto (simplificado)
    const updateQuantity = (productId, newQuantity) => {
        setCart(prevCart => {
            if (newQuantity < 1) {
                // Si la cantidad es menor a 1, lo eliminamos
                return prevCart.filter(item => item.id !== productId);
            }
            // Si no, actualizamos la cantidad
            return prevCart.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            );
        });
    };


    // El valor que se comparte a través del Contexto
    const value = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

// 3. Hook Personalizado para un uso más fácil
export const useCart = () => {
    return useContext(CartContext);
};