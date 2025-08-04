import React from "react";
import pieza1 from "../assets/4.png";
import pieza2 from "../assets/5.jpeg";
import impresora3d from "../assets/6.jpg";

const Hero = () => {
  const stats = [
    { value: "300+", label: "Modelos impresos" },
    { value: "10+", label: "Empresas atendidas" },
    { value: "7", label: "Tipos de filamento disponibles" },
    { value: "48h", label: "Entrega promedio" },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-r from-[#1f2937] to-[#111827]"
    >
      <article className="container mx-auto px-4 py-12 flex flex-col md:flex-row items-center">
        {/* Texto */}
        <div className="md:w-1/2 mb-10 md:mb-0" data-aos="fade-right">
          <hgroup>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Imprime tu idea en{" "}
              <mark className="text-[#4ADE80] bg-transparent">3D</mark>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg text-justify">
              Envíanos tu modelo 3D y lo convertimos en un objeto real.
              Brindamos servicios de impresión 3D personalizados para
              emprendedores, makers y empresas.
            </p>
          </hgroup>

          {/* Botones */}
          <nav className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#envia-tu-modelo"
              className="bg-[#4ADE80] hover:bg-[#34d399] text-[#0f172a] font-semibold px-8 py-3 rounded-full text-center transition shadow-lg"
            >
              Enviar Modelo
            </a>
            <a
              href="#como-funciona"
              className="border border-[#4ADE80] text-[#4ADE80] hover:bg-[#1f2937] px-8 py-3 rounded-full text-center transition"
            >
              ¿Cómo Funciona?
            </a>
          </nav>

          {/* Estadísticas */}
          <aside>
            <ul className="flex flex-wrap justify-center md:justify-start gap-6 text-center">
              {stats.map((stat, index) => (
                <li key={index} className="px-2">
                  <strong className="text-2xl font-bold text-[#4ADE80]">
                    {stat.value}
                  </strong>
                  <small className="block text-sm text-gray-300">
                    {stat.label}
                  </small>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* Imágenes 3D */}
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
          {[pieza1, pieza2, impresora3d].map((img, idx) => (
            <figure
              key={idx}
              className="relative aspect-square w-32 sm:w-36 md:w-40 lg:w-44"
              data-aos="zoom-in-up"
              data-aos-delay={idx * 150}
            >
              <span className="bg-[#4ADE80] rounded-full absolute inset-0 opacity-20 -z-10" />
              <img
                src={img}
                alt={`Ejemplo impresión 3D ${idx + 1}`}
                className="w-full h-full object-cover rounded-full shadow-2xl"
                loading="eager"
              />
            </figure>
          ))}
        </div>
      </article>
    </section>
  );
};

export default Hero;
