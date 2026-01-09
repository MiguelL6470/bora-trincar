'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-black mb-4">
              <span className="text-red-600">BORA</span> TRINCAR
            </h3>
            <p className="text-gray-400 text-sm">
              Landing page de exemplo. Transformando vidas através do treino em casa.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#planos" className="hover:text-white transition-colors">Planos</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a>
              </li>
              <li>
                <a href="#o-que-voce-recebe" className="hover:text-white transition-colors">O Que Você Recebe</a>
              </li>
              <li>
                <a href="#bonus" className="hover:text-white transition-colors">Bônus</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/termos" className="hover:text-white transition-colors">Termos de Uso</a>
              </li>
              <li>
                <a href="/politica" className="hover:text-white transition-colors">Política de Privacidade</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Perguntas Frequentes</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: contato@bora-trincar.com.br</li>
              <li>Suporte: Segunda a Sexta, 9h às 18h</li>
              <li className="mt-4">
                <p className="text-white font-semibold mb-2">Formas de Pagamento:</p>
                <p className="text-xs">Cartão de Crédito • Boleto • Pix</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>
              © {new Date().getFullYear()} Bora Trincar. Todos os direitos reservados.
            </p>
            <p className="mt-4 md:mt-0">
              Desenvolvido com 💪 para transformar vidas
            </p>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center max-w-4xl mx-auto">
            <p className="mb-2">
              <strong>TERMOS E CONDIÇÕES</strong>
            </p>
            <p className="mb-4">
              As informações disponíveis neste site não substituem em nenhuma hipótese o parecer médico profissional. Sempre consulte o seu médico sobre qualquer assunto relativo à sua saúde e aos tratamentos e medicamentos tomados por você ou pelas pessoas que recebem seus cuidados e atenção.
            </p>
            <p className="mb-2">
              <strong>Compra 100% segura!</strong> Receba imediatamente seu acesso após a confirmação do pagamento. O pagamento é processado de forma segura através de nossa plataforma de checkout.
            </p>
            <p className="text-xs italic">
              Esta é uma landing page de exemplo. Bora Trincar é uma marca fictícia utilizada para demonstração de serviços de criação de landing pages.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

