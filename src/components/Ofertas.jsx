import React from "react";
import oferta1 from "../assets/1.png";
import oferta2 from "../assets/2.png";
import oferta3 from "../assets/3.png";

const ofertas = [
  {
    img: oferta1,
    titulo: "Pack Maker 3x2",
    descripcion:
      "Envía 3 modelos pequeños (hasta 8x8x8cm) y paga solo por 2. Ideal para prototipos.",
  },
  {
    img: oferta2,
    titulo: "Primera impresión con 20% OFF",
    descripcion:
      "Si es tu primer pedido con nosotros, accede a un 20% de descuento automático.",
  },
  {
    img: oferta3,
    titulo: "Upgrade de filamento gratuito",
    descripcion:
      "Por pedidos mayores a S/150, actualiza gratis a PLA+ o PETG sin costo adicional.",
  },
];

const Ofertas = () => {
  return (
    <section
      id="ofertas"
      className="bg-[#111827] py-12 px-4 md:px-8 lg:px-40 text-[#4ADE80]"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Ofertas Especiales
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {ofertas.map((oferta, idx) => (
            <div
              key={idx}
              className="bg-[#1f2937] rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <img
                src={oferta.img}
                alt={oferta.titulo}
                className="w-full h-52 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-[#4ADE80]">
                  {oferta.titulo}
                </h3>
                <p className="text-gray-300 text-sm">{oferta.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ofertas;
