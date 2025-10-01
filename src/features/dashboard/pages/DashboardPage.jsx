import React, { useState, useEffect } from 'react'; // ⬅️ IMPORTACIONES DE HOOKS
import { useNavigate } from 'react-router-dom';     // ⬅️ IMPORTACIÓN DE NAVIGATE
import './DashboardPage.css'; 


// ⬅️ 1. IMPORTACIONES Y DATOS DEL CARRUSEL ⬅️

// IMPORTA TUS IMÁGENES AQUÍ (Asegúrate de que los nombres y rutas sean correctos)
import OfertaImg1 from '../../../assets/images/blusa beige.jpg'; 
import OfertaImg2 from '../../../assets/images/blusa straples blanca.jpg'; // Revisa si tu nombre es 'blusa straples blanca.jpg' o sin espacios
import OfertaImg3 from '../../../assets/images/oversize negra.jpg'; 

const carouselItems = [
    {
        image: OfertaImg1,
        title: '¡NUEVA COLECCIÓN!',
        caption: '50% de descuento en la segunda prenda.',
        id: 1,
    },
    {
        image: OfertaImg2,
        title: 'OFERTA FLASH',
        caption: '20% de descuento solo por 48 horas.',
        id: 2,
    },
    {
        image: OfertaImg3,
        title: 'ENVÍO GRATIS',
        caption: 'En pedidos superiores a $50.000.',
        id: 3,
    },
];

export function DashboardPage() {
    const navigate = useNavigate();
    const [activeIndex, setActiveIndex] = useState(0);
    const totalSlides = carouselItems.length;

    // ⬅️ 2. LÓGICA DEL CARRUSEL (MANTENIDA) ⬅️
    
    // Avance automático
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % totalSlides);
        }, 5000); 
        return () => clearInterval(interval);
    }, [totalSlides]);
    
    // Funciones de flechas
    const goToPrevSlide = () => {
        setActiveIndex((current) => (current === 0 ? totalSlides - 1 : current - 1));
    };
    const goToNextSlide = () => {
        setActiveIndex((current) => (current + 1) % totalSlides);
    };

    // Navegación al hacer clic
    const handleOfferClick = () => {
        navigate('/productos'); 
    };

    return (
        <div className="dashboard-container">
            {/* Sección del Banner (Se mantiene arriba) */}
            <div className="dashboard-banner">
                <h1 className="banner-title">STREETWEAR</h1>
            </div>

            {/* ⬅️ NUEVA ESTRUCTURA DE COLUMNAS (Historia y Carrusel) ⬅️ */}
            <div className="content-columns">
                
                {/* 1. Columna Izquierda: Historia (TU CÓDIGO ORIGINAL) */}
                <div className="presentation-section">
                    <h2 className="section-title">Nuestra Historia</h2>
                    <p>
                        Bienvenido a STREETWEAR, tu destino para la moda urbana más auténtica y vanguardista. En
                        nuestra tienda, encontrarás una selección curada de prendas que capturan el espíritu de la calle:
                        desde camisetas con gráficos audaces y sudaderas oversize, hasta zapatillas de edición limitada y
                        accesorios que completarán tu look.
                    </p>
                    <p>
                        Creemos que la ropa urbana es más que una simple moda; es una forma de expresión personal y una
                        conexión con la cultura. Cada pieza en nuestra colección ha sido elegida para ofrecerte no solo
                        estilo, sino también calidad y comodidad. Explora nuestras colecciones y encuentra lo que te hace
                        único.
                    </p>
                </div>

                {/* 2. Columna Derecha: Carrusel de Ofertas (El que pediste) */}
                <div className="carousel-column">
                    <h2 className="section-title-small">Ofertas de Hoy</h2>
                    <div className="custom-carousel">
                        
                        {/* Botón de Retroceso */}
                        <button 
                            className="carousel-control prev" 
                            onClick={goToPrevSlide}
                            aria-label="Diapositiva anterior"
                        >
                            &lt;
                        </button>

                        {/* Contenedor de las diapositivas con desplazamiento */}
                        <div 
                            className="carousel-inner"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {carouselItems.map((item) => (
                                <div 
                                    className="carousel-item-custom" 
                                    key={item.id}
                                    onClick={handleOfferClick}
                                >
                                    <img
                                        className="carousel-image"
                                        src={item.image}
                                        alt={item.title}
                                    />
                                    <div className="carousel-caption-custom">
                                        <h3>{item.title}</h3>
                                        <p>{item.caption}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Botón de Avance */}
                        <button 
                            className="carousel-control next" 
                            onClick={goToNextSlide}
                            aria-label="Diapositiva siguiente"
                        >
                            &gt;
                        </button>

                        {/* Indicadores de navegación (puntos) */}
                        <div className="carousel-indicators">
                            {carouselItems.map((_, index) => (
                                <button
                                    key={index}
                                    className={`indicator-dot ${index === activeIndex ? 'active' : ''}`}
                                    onClick={() => setActiveIndex(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}