import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de privacidade do Bora Trincar',
}

export default function PoliticaPage() {
  return (
    <div className="bg-white">
      <div className="container-custom section-padding">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Política de Privacidade</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Informações que Coletamos</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Coletamos informações que você nos fornece diretamente, incluindo:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Nome completo e informações de contato (e-mail, telefone)</li>
              <li>Informações de pagamento processadas pela plataforma Hotmart</li>
              <li>Dados de uso da plataforma e preferências</li>
              <li>Informações fornecidas em formulários de contato</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Como Utilizamos suas Informações</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Utilizamos as informações coletadas para:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Fornecer e melhorar nossos serviços</li>
              <li>Processar pagamentos e gerenciar sua conta</li>
              <li>Enviar comunicações importantes sobre o serviço</li>
              <li>Personalizar sua experiência</li>
              <li>Analisar uso e melhorar funcionalidades</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. Compartilhamento de Informações</h2>
            <p className="text-gray-600 leading-relaxed">
              Não vendemos suas informações pessoais. Podemos compartilhar dados com:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mt-4">
              <li>Plataforma Hotmart (processamento de pagamentos)</li>
              <li>Provedores de serviços que nos auxiliam na operação (análise, hospedagem)</li>
              <li>Autoridades legais quando exigido por lei</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Cookies e Tecnologias Similares</h2>
            <p className="text-gray-600 leading-relaxed">
              Utilizamos cookies e tecnologias similares para melhorar sua experiência, analisar tráfego e personalizar conteúdo. 
              Você pode gerenciar preferências de cookies através das configurações do seu navegador.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Segurança dos Dados</h2>
            <p className="text-gray-600 leading-relaxed">
              Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações contra acesso não autorizado, 
              alteração, divulgação ou destruição. No entanto, nenhum método de transmissão pela internet é 100% seguro.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Seus Direitos</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              De acordo com a LGPD, você tem direito a:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Acesso aos seus dados pessoais</li>
              <li>Correção de dados incompletos ou desatualizados</li>
              <li>Exclusão de dados desnecessários</li>
              <li>Portabilidade dos dados</li>
              <li>Revogação do consentimento</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Retenção de Dados</h2>
            <p className="text-gray-600 leading-relaxed">
              Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir os propósitos descritos nesta política, 
              a menos que um período de retenção mais longo seja exigido ou permitido por lei.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Alterações nesta Política</h2>
            <p className="text-gray-600 leading-relaxed">
              Podemos atualizar esta política periodicamente. Notificaremos sobre mudanças significativas através de e-mail ou 
              aviso em nosso site. A data da última atualização será sempre indicada.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Contato</h2>
            <p className="text-gray-600 leading-relaxed">
              Para questões sobre privacidade ou exercer seus direitos, entre em contato através dos canais de suporte disponíveis.
            </p>
          </section>

          <p className="text-sm text-gray-500 mt-8">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  )
}

