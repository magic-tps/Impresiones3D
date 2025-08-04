import React from "react";
import Slider from "react-slick";
import pieza1 from "../assets/1.png";
import pieza2 from "../assets/2.png";
import pieza3 from "../assets/3.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const productos = [
  {
    nombre: "Engranaje Personalizado",
    tipo: "PLA – 0.2mm resolución",
    imagen: pieza1,
    descripcion:
      "Ideal para prototipos mecánicos y validación funcional. Impreso en PLA resistente.",
  },
  {
    nombre: "Figura Decorativa",
    tipo: "Resina – Alta precisión",
    imagen: pieza2,
    descripcion:
      "Impresión en resina UV para acabados finos, ideal para coleccionistas y diseñadores.",
  },
  {
    nombre: "Soporte Técnico 3D",
    tipo: "PETG – Uso estructural",
    imagen: pieza3,
    descripcion:
      "Pieza funcional fabricada para aplicaciones industriales con excelente resistencia térmica.",
  },
];

const CatalogoCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section
      id="catalogo"
      className="bg-gradient-to-r from-[#111827] to-[#1f2937] py-16"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#4ADE80] mb-12">
          Nuestro Catálogo
        </h2>

        <Slider {...settings}>
          {productos.map((pieza, index) => (
            <div key={index} className="px-4">
              <div className="bg-[#0f172a] rounded-lg overflow-hidden shadow-lg">
                <img
                  src={pieza.imagen}
                  alt={`Modelo 3D de ${pieza.nombre}`}
                  className="w-full h-80 object-cover"
                  loading="lazy"
                />
                <div className="p-6 text-white">
                  <h3 className="text-xl font-semibold text-[#4ADE80] mb-1">
                    {pieza.nombre}
                  </h3>
                  <p className="italic text-sm text-gray-400 mb-2">
                    {pieza.tipo}
                  </p>
                  <p className="text-sm text-gray-300 mb-4">
                    {pieza.descripcion}
                  </p>
                  <a
                    href="#contact"
                    className="inline-block bg-[#4ADE80] text-[#0f172a] font-semibold px-6 py-2 rounded-full text-sm hover:bg-[#34d399] transition"
                  >
                    Solicitar impresión
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default CatalogoCarousel;
