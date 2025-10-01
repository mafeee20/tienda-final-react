import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../cart/context/CartContext.jsx';
import './ProductPage.css'; // Asegúrate de que este archivo existe y tiene los estilos de cuadrícula

// ⬅️ Importa tus imágenes aquí (Asegúrate de que las rutas y nombres son correctos) ⬅️
import ProductImg1 from '../../../assets/images/blusa beige.jpg';
import ProductImg2 from '../../../assets/images/blusa straples blanca.jpg'; 
import ProductImg3 from '../../../assets/images/oversize negra.jpg';
import ProductImg4 from '../../../assets/images/blusa straples cafe.jpg';
import ProductImg5 from '../../../assets/images/blusa straples negra.jpg';
import ProductImg6 from '../../../assets/images/blusa un hombro blanca.jpg'; 
import ProductImg7 from '../../../assets/images/blusa straples negra 2.jpg';
import ProductImg8 from '../../../assets/images/camisa beige.jpg';
import ProductImg9 from '../../../assets/images/camisa casual negra.jpg';


// 1. DATOS SIMULADOS DE PRODUCTOS
const productsData = [
    {
        id: 1,
        name: 'blusa beige ',
        price: 35000,
        image: ProductImg1,
        stock: true,
    },
    {
        id: 2,
        name: 'strapes blanca',
        price: 42000,
        image: ProductImg2,
        stock: true,
    },
    {
        id: 3,
        name: 'oversize negra',
        price: 50000,
        image: ProductImg3,
        stock: false, // Producto Agotado
    },
    {
        id: 4,
        name: 'strapes cafe',
        price: 40000,
        image: ProductImg4,
        stock: true,
    },
    {
        id: 5,
        name: 'strapes negra',
        price: 42000,
        image: ProductImg5, // Reemplazar con imagen real
        stock: true,
    },
    {
        id: 6,
        name: 'un hombro blanca',
        price: 45000,
        image: ProductImg6, // Reemplazar con imagen real
        stock: true,
    },
    {
        id: 7,
        name: 'strapes negra larga',
        price: 39000,
        image: ProductImg7, // Reemplazar con imagen real
        stock: true,
    },
     {
        id: 8,
        name: 'camisa beige',
        price: 35000,
        image: ProductImg8, // Reemplazar con imagen real
        stock: true,
    },
     {
        id: 9,
        name: 'camisa casual negra',
        price: 37000,
        image: ProductImg9, // Reemplazar con imagen real
        stock: true,
    },
];


// 2. COMPONENTE PRINCIPAL DE LA PÁGINA
export function ProductsPage() {

     // ⬅️ HOOKS NUEVOS ⬅️
    const navigate = useNavigate(); // Para redirigir al usuario
    const { addToCart } = useCart(); // Para agregar el producto

    // Función que se ejecuta al presionar "Agregar al Carrito"
    const handleAddToCart = (product) => {
        addToCart(product); // 1. Agregar el producto al estado global
        navigate('/carrito');  // 2. Redirigir al usuario a la página /cart
    }
    
    // Función de formato de moneda (recomendado)
    const formatCurrency = (amount) => {
        return amount.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });
    };

    return (
        <div className="products-page-container">
            
            <h1 className="products-title">Nuestra Colección Urbana</h1>
            
            {/* Contenedor de la Cuadrícula (products-grid) */}
            <div className="products-grid">
                
                {productsData.map((product) => (
                    
                    // Contenedor individual de cada producto (product-card)
                    <div 
                        key={product.id} 
                        className={`product-card ${product.stock ? '' : 'out-of-stock'}`}
                        // Aquí podrías agregar un onClick para ver el detalle del producto
                    >
                        
                        <div className="product-image-container">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="product-image" 
                            />                           
                        </div>  
                         {/* Aquí puedes mantener el AGOTADO si lo tenías */}
                         {!product.stock && (
                             <span className="stock-overlay">AGOTADO</span>
                         )}

                         {/* 🌟 NUEVO: EL CONTENEDOR DE DETALLES FLOTANTE 🌟 */}
                        <div className="detail-popover">
                            <p className="popover-title">Detalles </p>
                            <p className="popover-info">talla: S, M, L</p>
                            <p className="popover-info">⭐ 4.5/5 | Envío Gratis</p>
                            <button className="popover-btn" disabled={!product.stock}>Ver Más</button>
                        </div>

                        <div className="product-details">
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-price">{formatCurrency(product.price)}</p>
                            
                            <button 
                                className="add-to-cart-btn"
                                disabled={!product.stock}
                                // ⬅️ AGREGAMOS EL MANEJADOR DE CLIC AQUÍ ⬅️
                                onClick={() => handleAddToCart(product)} 
                            >
                                {product.stock ? 'Agregar al Carrito' : 'Ver Detalle'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
        </div>
    );
}