import React from 'react';
import { useCart } from '../context/CartContext.jsx'; // ⬅️ IMPORTAMOS EL HOOK
import { useNavigate } from 'react-router-dom'; // ⬅️ Para redirigir
import './CartPage.css'; // Estilos específicos para la página del carrito

export function CartPage() {
    const { cart, removeFromCart, updateQuantity } = useCart();
    const navigate = useNavigate();

    // Función de formato de moneda (la misma que en ProductsPage)
    const formatCurrency = (amount) => {
        return amount.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });
    };

    // Calcular subtotales y total
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCost = subtotal > 100000 ? 0 : 15000; // Envío gratis si la compra supera 100.000 COP
    const total = subtotal + shippingCost;


    // Si el carrito está vacío
    if (cart.length === 0) {
        return (
            <div className="cart-container empty-cart">
                <h1 className="cart-title">Tu Carrito Está Vacío</h1>
                <p>Parece que aún no has agregado productos.</p>
                <button 
                    className="continue-shopping-btn"
                    onClick={() => navigate('/')}
                >
                    Volver a la Tienda
                </button>
            </div>
        );
    }

    // Carrito con productos
    return (
        <div className="cart-container">
            <h1 className="cart-title">Tu Carrito de Compras ({cart.length} productos)</h1>

            <div className="cart-content">
                
                {/* ⬅️ COLUMNA IZQUIERDA: LISTA DE PRODUCTOS ⬅️ */}
                <div className="cart-items-list">
                    {cart.map((item) => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} className="cart-item-image" />
                            
                            <div className="item-details">
                                <h3 className="item-name">{item.name}</h3>
                                <p className="item-price">{formatCurrency(item.price)}</p>
                                <button 
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Eliminar
                                </button>
                            </div>

                            <div className="item-quantity-control">
                                <button 
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    disabled={item.quantity === 1}
                                >
                                    -
                                </button>
                                <span className="item-quantity">{item.quantity}</span>
                                <button 
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                    +
                                </button>
                            </div>

                            <div className="item-subtotal">
                                {formatCurrency(item.price * item.quantity)}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ⬅️ COLUMNA DERECHA: RESUMEN DE COMPRA ⬅️ */}
                <div className="cart-summary">
                    <h2>Resumen del Pedido</h2>
                    
                    <div className="summary-line">
                        <span>Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                        <span>{formatCurrency(subtotal)}</span>
                    </div>

                    <div className="summary-line">
                        <span>Costo de Envío</span>
                        <span className={shippingCost === 0 ? 'free-shipping' : ''}>
                            {shippingCost === 0 ? 'GRATIS' : formatCurrency(shippingCost)}
                        </span>
                    </div>

                    <div className="summary-line total-line">
                        <strong>Total Final</strong>
                        <strong>{formatCurrency(total)}</strong>
                    </div>

                    <button className="checkout-btn">
                        Proceder al Pago
                    </button>
                </div>
            </div>
            
            <button 
                className="continue-shopping-btn"
                onClick={() => navigate('/')}
            >
                Continuar Comprando
            </button>

        </div>
    );
}