const TRY_LIVE =
  'https://cursor.com/agents/bc-93e94848-6916-5453-8fe8-8c6314305323#desktop';
const REPO = 'https://github.com/prisoares/ludi-sports';

export default function OverviewPage() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-media" aria-hidden>
          <img
            src="/ludi-partner-demo-still.png"
            alt=""
            width={1280}
            height={720}
          />
        </div>
        <div className="wrap hero-inner">
          <p className="brand">LUDI</p>
          <h1>Reserva de quadras, do lado do jogador e do parceiro</h1>
          <p className="lede">
            Marketplace brasileiro (MVP em Porto Alegre) — um resumo direto do
            que já existe e como experimentar.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#como-usar">
              Ver o demo
            </a>
            <a className="btn btn-ghost" href={TRY_LIVE} target="_blank" rel="noreferrer">
              Abrir Try Live
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="o-que-e" aria-labelledby="o-que-e-title">
          <div className="wrap">
            <p className="section-label">O projeto</p>
            <h2 id="o-que-e-title">O que é o LUDI</h2>
            <div className="prose">
              <p>
                O <strong>LUDI</strong> é um marketplace two-sided de{' '}
                <strong>reserva de quadras esportivas</strong> no Brasil,
                100% em português. No MVP, a cidade âncora é{' '}
                <strong>Porto Alegre</strong>.
              </p>
              <p>
                Há dois papéis na mesma conta: <strong>Usuário</strong> (quem
                joga e reserva) e <strong>Parceiro</strong> (quem gerencia o
                local, as quadras e as solicitações). O fluxo típico: escolher
                horário → pedido → parceiro aceita em até 15 minutos →
                pagamento Pix.
              </p>
            </div>
          </div>
        </section>

        <section id="feito" aria-labelledby="feito-title">
          <div className="wrap">
            <p className="section-label">Status</p>
            <h2 id="feito-title">O que já fizemos</h2>
            <p className="section-intro">
              Fatias do MVP já no monorepo — auth, inventário, booking, painel
              parceiro, app mobile e pedaços de retenção. Integrações de
              pagamento e WhatsApp rodam em stub quando não há chaves reais.
            </p>
            <ul className="checklist">
              <li>
                <strong>Auth com CPF</strong> — cadastro/login, JWT, conta dual
                usuário/parceiro; validação de CPF (algoritmo + bureau stub).
              </li>
              <li>
                <strong>Inventário e locks</strong> — slots com Redis (ou
                advisory lock no Postgres) para evitar overbooking.
              </li>
              <li>
                <strong>Booking hold 15 min</strong> — state machine{' '}
                <code>requested → hold_15m → accepted → payment_pending →
                confirmed</code> (também expired / cancelled / no_show).
              </li>
              <li>
                <strong>Pix via Asaas (stub)</strong> — gera cobrança e
                simula liquidação; comissão 5% no fluxo.
              </li>
              <li>
                <strong>Partner-web (Next.js)</strong> — login, dashboard,
                inbox aceitar/recusar, locais e quadras.
              </li>
              <li>
                <strong>App Expo</strong> — login, esportes, mapa/lista,
                detalhe, solicitar reserva, histórico, perfil com troca de
                papel, inbox parceiro.
              </li>
              <li>
                <strong>Retenção / ops no backend</strong> — chat por reserva,
                push scaffolding, billing estimado 1% do GMV, cities.
              </li>
              <li>
                <strong>Notificações WhatsApp</strong> — provedor stub
                (360dialog) até existirem credenciais.
              </li>
            </ul>
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-title">
          <div className="wrap">
            <p className="section-label">Tecnologia</p>
            <h2 id="stack-title">Stack</h2>
            <p className="section-intro">
              Monorepo Turborepo no GitHub — front do parceiro, API, app mobile
              e pacote compartilhado.
            </p>
            <ul className="stack-list">
              <li>
                <span className="layer">Frontend</span>
                <p className="detail">
                  <strong>Next.js</strong> (App Router) — painel{' '}
                  <code>partner-web</code> para o parceiro no desktop.
                </p>
              </li>
              <li>
                <span className="layer">Backend</span>
                <p className="detail">
                  <strong>NestJS</strong> + <strong>Prisma</strong> +{' '}
                  <strong>PostgreSQL</strong> + <strong>Redis</strong> —
                  auth, venues, inventory, booking, payments, billing, chat,
                  push.
                </p>
              </li>
              <li>
                <span className="layer">App</span>
                <p className="detail">
                  <strong>Expo (React Native)</strong> — binário dual-role
                  (jogador e parceiro) em TypeScript.
                </p>
              </li>
              <li>
                <span className="layer">Integrações</span>
                <p className="detail">
                  <strong>Asaas Pix</strong> e <strong>WhatsApp</strong>{' '}
                  (Meta Cloud / 360dialog) — stubs no ambiente de demo; chaves
                  reais ligam o caminho live.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section id="como-usar" aria-labelledby="como-usar-title">
          <div className="wrap">
            <p className="section-label">Experimentar</p>
            <h2 id="como-usar-title">Como ver e usar</h2>
            <p className="section-intro">
              Vídeo curto do painel parceiro (~26s): login → inbox → aceitar
              pedido → locais e quadras.
            </p>

            <div className="demo-stage">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/ludi-partner-demo-still.png"
                aria-label="Demo do painel parceiro LUDI"
              >
                <source src="/ludi-partner-demo.mp4" type="video/mp4" />
                Seu navegador não reproduz vídeo HTML5.
              </video>
            </div>

            <div className="how-grid">
              <div className="how-block">
                <h3>Try Live</h3>
                <p>
                  Há um ambiente de demo com a stack rodando (API na porta
                  3000, partner-web na 3001). Abra o desktop do agente:
                </p>
                <p>
                  <a className="btn btn-primary" href={TRY_LIVE} target="_blank" rel="noreferrer">
                    Abrir Try Live
                  </a>
                </p>
                <p className="note">
                  O app mobile Expo <strong>não</strong> está no Try Live —
                  só API + partner-web neste ambiente. Para o mobile, rode o
                  monorepo localmente.
                </p>
              </div>

              <div className="how-block">
                <h3>Login de seed (parceiro)</h3>
                <p>Conta de demonstração já no banco seed:</p>
                <div className="creds">
                  CPF: <code>52998224725</code>
                  <br />
                  Senha: <code>ludi123</code>
                  <br />
                  E-mail: <code>parceiro@planetball.com.br</code>
                </div>
                <p style={{ marginTop: '1rem' }}>
                  Jogador seed (API / app): CPF <code>39053344705</code> /{' '}
                  <code>ludi123</code>.
                </p>
                <ul>
                  <li>
                    Código: <a href={REPO} target="_blank" rel="noreferrer">github.com/prisoares/ludi-sports</a>
                  </li>
                  <li>Swagger da API local: <code>/docs</code> na porta 3000</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="proximos" aria-labelledby="proximos-title">
          <div className="wrap">
            <p className="section-label">Adiante</p>
            <h2 id="proximos-title">Próximos passos</h2>
            <ul className="checklist">
              <li>
                Ligar <strong>Asaas</strong> e <strong>WhatsApp</strong> com
                credenciais reais (hoje são stubs).
              </li>
              <li>
                Subir o <strong>app Expo</strong> no fluxo de demo (EAS /
                device), além do partner-web.
              </li>
              <li>
                <strong>Google Maps</strong> nativo no mobile e endurecer ops
                (conciliação Pix, KYC).
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          Página de visão geral do LUDI — não é o produto em produção.{' '}
          <a href={REPO} target="_blank" rel="noreferrer">
            Repositório
          </a>
          .
        </div>
      </footer>
    </div>
  );
}
