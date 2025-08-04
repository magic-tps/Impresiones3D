import React from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <footer className="bg-[#111827] text-white py-10 px-4 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 items-center text-center md:text-left">
          {/* Logo o nombre */}
          <div>
            <h3 className="text-2xl font-bold text-[#4ADE80]">3Dartyc</h3>
            <p className="text-sm text-gray-400 mt-2">
              Transformamos tus ideas en objetos reales con impresión 3D de alta
              precisión.
            </p>
          </div>

          {/* Navegación */}
          <div className="space-y-2">
            <h4 className="text-[#4ADE80] font-semibold mb-2">Enlaces</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="#inicio" className="hover:text-[#4ADE80] transition">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-[#4ADE80] transition">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#ofertas" className="hover:text-[#4ADE80] transition">
                  Ofertas
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#4ADE80] transition">
                  Contáctanos
                </a>
              </li>
            </ul>
          </div>

          {/* Horario de atención */}
          <div className="space-y-2">
            <h4 className="text-[#4ADE80] font-semibold mb-2">Horario</h4>
            <p className="text-sm text-gray-400">
              Lunes a Viernes: 9:00 a.m. - 6:00 p.m.
            </p>
            <p className="text-sm text-gray-400">
              Sábados: 10:00 a.m. - 2:00 p.m.
            </p>
            <p className="text-sm text-gray-400">Domingos: Cerrado</p>
          </div>

          {/* Redes sociales */}
          <div className="space-y-2">
            <h4 className="text-[#4ADE80] font-semibold mb-2">Síguenos</h4>
            <div className="flex justify-center md:justify-start gap-4 text-xl">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <FaFacebookF className="text-[#1877F2]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <FaInstagram className="text-[#E1306C]" />
              </a>
              <a
                href="https://wa.me/51924786633"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <FaWhatsapp className="text-[#25D366]" />
              </a>
            </div>
          </div>
        </div>

        {/* Derechos de autor */}
        <div className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} 3Dartyc | Desarrollado por MagiCoder.
          Todos los derechos reservados.
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href="https://wa.me/51924786633"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-[#25D366] text-white p-4 rounded-full shadow-lg z-50 hover:scale-110 transition-transform"
        title="Chatea con nosotros por WhatsApp"
      >
        <FaWhatsapp size={24} />
      </a>
    </>
  );
};

export default Footer;
