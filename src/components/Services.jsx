import React from "react";
import { FaCogs, FaCube, FaShippingFast } from "react-icons/fa";

const services = [
  {
    icon: <FaCube size={36} className="text-[#4ADE80]" />,
    title: "Impresión 3D Personalizada",
    description:
      "Transformamos tus diseños 3D en objetos reales con precisión milimétrica y materiales de alta calidad.",
    aosDelay: 0,
  },
  {
    icon: <FaCogs size={36} className="text-[#4ADE80]" />,
    title: "Asesoría Técnica",
    description:
      "Te ayudamos a optimizar tus archivos STL y elegir el mejor tipo de filamento según tu proyecto.",
    aosDelay: 150,
  },
  {
    icon: <FaShippingFast size={36} className="text-[#4ADE80]" />,
    title: "Envío Nacional",
    description:
      "Despachamos tus piezas a todo el Perú, bien protegidas y listas para usar en tiempo récord.",
    aosDelay: 300,
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-[#111827] py-16 px-4 md:px-8">
      <div className="container mx-auto">
        <h2
          className="text-3xl md:text-4xl font-bold text-center text-[#4ADE80] mb-12"
          data-aos="fade-up"
        >
          Nuestros Servicios
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <article
              key={index}
              className="bg-[#1f2937] rounded-lg shadow-lg p-8 text-center hover:scale-105 transition-transform duration-300"
              data-aos="fade-up"
              data-aos-delay={service.aosDelay}
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-300">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
