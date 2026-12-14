import { Link } from "react-router";
import { ROUTES } from "@/routes/paths";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import Container from "./Container";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-auto p-4 bg-green-900 text-white">
      <Container className="grid md:grid-cols-4 gap-8">

        {/* Institucional */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Logo className="w-12 h-12 shrink-0 object-contain" />

            <h2 className="text-base font-semibold leading-snug font-bold">
              Centro de Estudos para Sistemas Sustentáveis
            </h2>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div className="w-12 flex items-center justify-center shrink-0">
              <img
                src="public/assets/members/assets/logoUFF.png"
                alt="Logo UFF"
                className="w-12 h-auto object-contain"
              />
            </div>

            <span className="text-base font-semibold leading-snug font-bold">
              Universidade Federal Fluminense
            </span>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div className="w-12 flex items-center justify-center shrink-0">
              <img
                src="public/assets/members/assets/logoEscola.png"
                alt="Logo Escola de Engenharia"
                className="w-12 h-12 object-contain rounded bg-white/95 p-1"
              />
            </div>

            <span className="text-base font-semibold leading-snug font-bold">
              Escola de Engenharia Industrial Metalúrgica de Volta Redonda
            </span>
          </div>

          <div>
            <p>© 2026 CESS/UFF. Todos os direitos reservados.</p>
          </div>
        </div>       

        {/* Links Úteis */}
        <div className="flex flex-col">
          <span className="font-bold text-2xl mb-2">
            Links Úteis
          </span>

          <ul>
            <li>
              <Link
                to={ROUTES.home}
                className="transition-all duration-200 hover:scale-105 hover:text-emerald-300"
              >
                Início
              </Link>
            </li>

            <li>
              <Link
                to={ROUTES.sobre}
                className="transition-all duration-200 hover:scale-105 hover:text-emerald-300"
              >
                Sobre
              </Link>
            </li>

            <li>
              <Link
                to={ROUTES.projetos}
                className="transition-all duration-200 hover:scale-105 hover:text-emerald-300"
              >
                Projetos
              </Link>
            </li>

            <li>
              <Link
                to={ROUTES.pesquisas}
                className="transition-all duration-200 hover:scale-105 hover:text-emerald-300"
              >
                Pesquisas
              </Link>
            </li>

            <li>
              <Link
                to={ROUTES.homeEquipe}
                className="transition-all duration-200 hover:scale-105 hover:text-emerald-300"
              >
                Equipe
              </Link>
            </li>

            <li>
              <Link
                to={ROUTES.homeContato}
                className="transition-all duration-200 hover:scale-105 hover:text-emerald-300"
              >
                Contato
              </Link>
            </li>
          </ul>
        </div>

        {/* Redes Sociais */}
        <div className="flex flex-col">
          <span className="text-2xl font-bold">
            Siga-nos
          </span>

          <ul className="mt-4 flex items-center gap-6">
            <li>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex transition-all duration-200 hover:scale-110 hover:text-emerald-300"
              >
                <FaFacebookF size={24} />
              </a>
            </li>

            <li>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex transition-all duration-200 hover:scale-110 hover:text-emerald-300"
              >
                <FaLinkedinIn size={24} />
              </a>
            </li>

            <li>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex transition-all duration-200 hover:scale-110 hover:text-emerald-300"
              >
                <FaInstagram size={24} />
              </a>
            </li>

            <li>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex transition-all duration-200 hover:scale-110 hover:text-emerald-300"
              >
                <FaYoutube size={24} />
              </a>
            </li>
          </ul>
        </div>

        {/* Endereço */}
        <div className="flex flex-col">
          <span className="font-bold text-2xl mb-2">
            Endereço
          </span>

          <p>
            Av. Desembargador Ellis Hermydio Figueira, nº 783,
            Aterrado, Volta Redonda-RJ
          </p>
        </div>

      </Container>
    </footer>
  );
}