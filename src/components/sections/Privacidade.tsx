export function Privacidade() {
  return (
    <section id="privacidade" className="py-20 bg-[#0a0a0a]">
      <div className="container max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-light text-white mb-2">
          Política de{" "}
          <span className="text-uni-purple font-semibold">Privacidade</span>
        </h2>
        <p className="text-gray-500 text-sm mb-10">
          Última atualização: maio de 2026 — em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD)
        </p>

        <div className="space-y-8 text-gray-400 text-sm leading-relaxed">
          <div>
            <h3 className="text-white font-medium text-base mb-2">1. Quem somos</h3>
            <p>
              A <strong className="text-gray-200">Uni Ecossistema de Impacto e Transformação LTDA</strong> (CNPJ 51.712.497/0001-01),
              com sede na Av. Affonso José Aiello, 694 — Vila Aviação, Bauru/SP, CEP 17018-520,
              é a controladora dos dados pessoais coletados neste site.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">2. Dados que coletamos</h3>
            <p>Coletamos dados pessoais fornecidos diretamente por você por meio de:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-gray-500">
              <li>Formulários de contato: nome, e-mail e telefone.</li>
              <li>Contato via WhatsApp: nome do perfil e número de telefone.</li>
              <li>Navegação no site: dados de acesso coletados por ferramentas de analytics (ver item 7).</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">3. Finalidade do tratamento</h3>
            <p>Seus dados são utilizados para:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-gray-500">
              <li>Responder às suas solicitações de contato e agendamento.</li>
              <li>Prestar atendimento e suporte ao cliente.</li>
              <li>Enviar comunicações comerciais sobre nossos espaços e serviços (com seu consentimento).</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">4. Compartilhamento de dados</h3>
            <p>
              Não compartilhamos seus dados pessoais com terceiros para fins comerciais ou de marketing.
              Podemos compartilhar informações apenas com prestadores de serviços essenciais (hospedagem,
              analytics) sob obrigação contratual de confidencialidade, ou quando exigido por lei.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">5. Retenção dos dados</h3>
            <p>
              Mantemos seus dados pelo tempo necessário para cumprir as finalidades descritas nesta política
              ou conforme exigido por lei. Dados de contato são retidos por até 5 anos após o último
              relacionamento ativo, salvo obrigação legal distinta.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">6. Seus direitos (LGPD)</h3>
            <p>Você tem direito a:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-gray-500">
              <li>Confirmar a existência de tratamento dos seus dados.</li>
              <li>Acessar os dados que temos sobre você.</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
              <li>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários.</li>
              <li>Revogar o consentimento a qualquer momento.</li>
              <li>Solicitar a portabilidade dos seus dados.</li>
            </ul>
            <p className="mt-2">
              Para exercer esses direitos, entre em contato pelo e-mail{" "}
              <a href="mailto:contato@sejauni.com.br" className="text-uni-purple hover:underline">
                contato@sejauni.com.br
              </a>.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">7. Cookies e analytics</h3>
            <p>
              Utilizamos cookies essenciais para o funcionamento do site e ferramentas de analytics
              (como Google Analytics) para entender o comportamento dos visitantes de forma agregada
              e anônima. Você pode desativar cookies nas configurações do seu navegador, o que pode
              afetar a experiência de navegação.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">8. Contato</h3>
            <p>
              Dúvidas sobre esta política ou sobre o tratamento dos seus dados pessoais podem ser
              enviadas para:{" "}
              <a href="mailto:contato@sejauni.com.br" className="text-uni-purple hover:underline">
                contato@sejauni.com.br
              </a>
              {" "}ou pelo telefone{" "}
              <a href="tel:+5514981505034" className="text-uni-purple hover:underline">
                (14) 98150-5034
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
