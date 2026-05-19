export function Termos() {
  return (
    <section id="termos" className="py-20 bg-[#0d0d0d]">
      <div className="container max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-light text-white mb-2">
          Termos de{" "}
          <span className="text-uni-purple font-semibold">Uso</span>
        </h2>
        <p className="text-gray-500 text-sm mb-10">
          Última atualização: maio de 2026
        </p>

        <div className="space-y-8 text-gray-400 text-sm leading-relaxed">
          <div>
            <h3 className="text-white font-medium text-base mb-2">1. Aceitação dos termos</h3>
            <p>
              Ao acessar e utilizar o site <strong className="text-gray-200">sejauni.com.br</strong>,
              você concorda com estes Termos de Uso. Caso não concorde com alguma disposição, pedimos
              que deixe de utilizar o site. A Uni Ecossistema de Impacto e Transformação LTDA
              (CNPJ 51.712.497/0001-01) reserva-se o direito de atualizar estes termos a qualquer momento.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">2. Uso do site</h3>
            <p>
              Este site tem caráter exclusivamente informativo sobre os espaços, serviços e a proposta
              da Uni Connect. Você se compromete a utilizá-lo de forma lícita, não realizando ações
              que possam prejudicar o funcionamento do site, outros usuários ou terceiros.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">3. Propriedade intelectual</h3>
            <p>
              Todo o conteúdo disponível neste site — incluindo textos, imagens, logotipos, identidade
              visual, vídeos e demais materiais — é de propriedade exclusiva da Uni Ecossistema de
              Impacto e Transformação LTDA ou de seus licenciadores. É vedada a reprodução, distribuição
              ou utilização comercial sem autorização prévia e expressa por escrito.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">4. Agendamentos e reservas</h3>
            <p>
              Este site é de natureza informacional. Consultas de disponibilidade e solicitações de
              agendamento realizadas via formulário ou WhatsApp estão sujeitas à confirmação pela
              equipe da Uni Connect. Nenhuma reserva é considerada confirmada até o recebimento de
              comunicação expressa da nossa equipe.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">5. Limitação de responsabilidade</h3>
            <p>
              A Uni Connect não se responsabiliza por danos diretos ou indiretos decorrentes do uso
              ou da impossibilidade de uso deste site, incluindo falhas técnicas, interrupções ou
              imprecisões nas informações publicadas. As informações são fornecidas "no estado em que
              se encontram" e podem ser alteradas sem aviso prévio.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">6. Links externos</h3>
            <p>
              O site pode conter links para sites de terceiros. A Uni Connect não possui controle sobre
              esses sites e não se responsabiliza pelo seu conteúdo, políticas de privacidade ou práticas.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">7. Lei aplicável e foro</h3>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito
              o foro da Comarca de <strong className="text-gray-200">Bauru/SP</strong> para dirimir
              quaisquer controvérsias decorrentes deste instrumento, com renúncia expressa a qualquer
              outro, por mais privilegiado que seja.
            </p>
          </div>

          <div>
            <h3 className="text-white font-medium text-base mb-2">8. Contato</h3>
            <p>
              Para dúvidas sobre estes termos, entre em contato pelo e-mail{" "}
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
