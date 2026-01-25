import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Termos e Condições',
  description: 'Termos e condições de uso do Bora Trincar',
}

export default function TermosPage() {
  return (
    <div className="bg-white">
      <div className="container-custom section-padding">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Termos e Condições</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Aceitação dos Termos</h2>
            <p className="text-gray-600 leading-relaxed">
              Ao acessar e utilizar o Bora Trincar, você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso. 
              Se você não concorda com alguma parte destes termos, não deve utilizar nosso serviço.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Descrição do Serviço</h2>
            <p className="text-gray-600 leading-relaxed">
              O Bora Trincar oferece um programa completo de emagrecimento e transformação corporal, incluindo treinos em casa, 
              orientações nutricionais e suporte através de plataforma digital. Os conteúdos são fornecidos para fins educacionais 
              e de orientação.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. Compra e Pagamento</h2>
            <p className="text-gray-600 leading-relaxed">
              Os pagamentos são processados através da plataforma Hotmart. Ao realizar uma compra, você concorda com os termos 
              de pagamento da Hotmart. Todos os valores são exibidos em reais (R$) e incluem impostos quando aplicável.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Política de Reembolso</h2>
            <p className="text-gray-600 leading-relaxed">
              O Bora Trincar oferece garantia de 7 dias para novos clientes, conforme política da plataforma Hotmart. 
              Solicitações de reembolso devem ser feitas através da plataforma dentro do prazo estipulado.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Uso do Conteúdo</h2>
            <p className="text-gray-600 leading-relaxed">
              Todo o conteúdo disponibilizado é de propriedade intelectual do Bora Trincar e está protegido por direitos autorais. 
              É proibida a reprodução, distribuição ou comercialização sem autorização prévia por escrito.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Limitação de Responsabilidade</h2>
            <p className="text-gray-600 leading-relaxed">
              O Bora Trincar não se responsabiliza por lesões que possam ocorrer durante a prática dos exercícios. 
              Recomenda-se consultar um médico antes de iniciar qualquer programa de exercícios. Os resultados podem variar 
              de acordo com cada indivíduo.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Modificações dos Termos</h2>
            <p className="text-gray-600 leading-relaxed">
              Reservamo-nos o direito de modificar estes termos a qualquer momento. Alterações serão publicadas nesta página 
              com data de atualização. O uso contínuo do serviço após modificações constitui aceitação dos novos termos.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Contato</h2>
            <p className="text-gray-600 leading-relaxed">
              Para questões sobre estes termos, entre em contato através dos canais de suporte disponíveis na plataforma.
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

