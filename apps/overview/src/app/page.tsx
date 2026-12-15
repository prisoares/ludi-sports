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
            Marketplace brasileiro (MVP em Porto Alegre) — resumo do que já
            existe nos dois papéis e como experimentar.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#visoes">
              Ver as duas visões
            </a>
            <a className="btn btn-ghost" href="#como-usar">
              Como experimentar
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
                A mesma conta serve os dois lados: <strong>cliente
                (jogador)</strong> reserva e paga; <strong>parceiro</strong>{' '}
                gerencia local, quadras e pedidos. Fluxo típico: escolher
                horário → pedido → parceiro aceita em até 15 minutos →
                pagamento Pix.
              </p>
            </div>
          </div>
        </section>

        <section id="visoes" aria-labelledby="visoes-title">
          <div className="wrap">
            <p className="section-label">Dois papéis</p>
            <h2 id="visoes-title">Visão do cliente e do parceiro</h2>
            <p className="section-intro">
              O MVP cobre os dois lados. O app Expo é dual-role; o painel
              web é focado no parceiro no desktop.
            </p>

            <div className="roles">
              <article className="role">
                <p className="role-eyebrow">Cliente · jogador</p>
                <h3>App Expo</h3>
                <p>
                  Onde o jogador descobre quadras em POA, pede horário e
                  acompanha o pagamento.
                </p>
                <ul>
                  <li>Login / cadastro com CPF</li>
                  <li>Início com próximas reservas e alertas</li>
                  <li>Esportes → lista de venues (distância / preço)</li>
                  <li>Mapa com pins das quadras</li>
                  <li>Detalhe do local → solicitar reserva (hold 15 min)</li>
                  <li>Histórico + pagar Pix (stub)</li>
                  <li>Perfil com troca de papel usuário ↔ parceiro</li>
                </ul>
                <p className="role-where">
                  Código: <code>apps/mobile</code> · vídeo demo abaixo
                </p>
              </article>

              <article className="role">
                <p className="role-eyebrow">Parceiro · gestor</p>
                <h3>Partner-web + app</h3>
                <p>
                  Onde o parceiro confirma pedidos, vê GMV e cuida de locais
                  e quadras — no desktop e também no app.
                </p>
                <ul>
                  <li>Login CPF no painel Next.js</li>
                  <li>Dashboard (venues, quadras, GMV, taxa 1%)</li>
                  <li>Inbox: aceitar / recusar solicitações</li>
                  <li>Locais e quadras (CRUD / agenda)</li>
                  <li>Inbox parceiro também no Expo</li>
                  <li>Billing estimado 1% do GMV no backend</li>
                </ul>
                <p className="role-where">
                  Código: <code>apps/partner-web</code> · vídeo demo abaixo
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="feito" aria-labelledby="feito-title">
          <div className="wrap">
            <p className="section-label">Status</p>
            <h2 id="feito-title">O que já fizemos</h2>
            <p className="section-intro">
              Fatias do MVP no monorepo — auth, inventário, booking, painel
              parceiro, app do cliente e pedaços de retenção. Asaas e
              WhatsApp ficam em stub sem chaves reais.
            </p>
            <ul className="checklist">
              <li>
                <strong>Auth com CPF</strong> — cadastro/login, JWT, conta dual
                cliente/parceiro; validação de CPF (algoritmo + bureau stub).
              </li>
              <li>
                <strong>Inventário e locks</strong> — slots com Redis (ou
                advisory lock no Postgres) para evitar overbooking.
              </li>
              <li>
                <strong>Booking hold 15 min</strong> — state machine{' '}
                <code>
                  requested → hold_15m → accepted → payment_pending → confirmed
                </code>{' '}
                (também expired / cancelled / no_show).
              </li>
              <li>
                <strong>Pix via Asaas (stub)</strong> — gera cobrança e
                simula liquidação; comissão 5% no fluxo.
              </li>
              <li>
                <strong>Cliente no Expo</strong> — esportes, mapa, detalhe,
                solicitar reserva, histórico, pagar Pix, perfil.
              </li>
              <li>
                <strong>Parceiro no Next.js</strong> — dashboard, inbox
                aceitar/recusar, locais e quadras.
              </li>
              <li>
                <strong>Retenção / ops na API</strong> — chat por reserva,
                push scaffolding, billing 1% GMV, cities.
              </li>
              <li>
                <strong>WhatsApp</strong> — provedor stub (360dialog) até
                existirem credenciais.
              </li>
            </ul>
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-title">
          <div className="wrap">
            <p className="section-label">Tecnologia</p>
            <h2 id="stack-title">Stack</h2>
            <p className="section-intro">
              Monorepo Turborepo — app do cliente, painel do parceiro, API e
              pacote compartilhado.
            </p>
            <ul className="stack-list">
              <li>
                <span className="layer">Cliente</span>
                <p className="detail">
                  <strong>Expo (React Native)</strong> — app dual-role em{' '}
                  <code>apps/mobile</code> (jogador + modo parceiro).
                </p>
              </li>
              <li>
                <span className="layer">Parceiro web</span>
                <p className="detail">
                  <strong>Next.js</strong> (App Router) — painel desktop em{' '}
                  <code>apps/partner-web</code>.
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
                <span className="layer">Integrações</span>
                <p className="detail">
                  <strong>Asaas Pix</strong> e <strong>WhatsApp</strong>{' '}
                  (Meta Cloud / 360dialog) — stubs no demo; chaves reais
                  ligam o caminho live.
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
              Dois demos curtos: <strong>cliente</strong> no Expo e{' '}
              <strong>parceiro</strong> no partner-web. O Try Live atual sobe
              API + partner-web; o Expo roda no monorepo local.
            </p>

            <div className="demo-pair">
              <div>
                <h3 className="subhead">Demo cliente (~8s)</h3>
                <p className="section-intro tight">
                  Login → Esportes → Planetball → solicitar → Histórico.
                </p>
                <div className="demo-stage">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/ludi-client-demo-still.png"
                    aria-label="Demo do app cliente LUDI"
                  >
                    <source src="/ludi-client-demo.mp4" type="video/mp4" />
                    Seu navegador não reproduz vídeo HTML5.
                  </video>
                </div>
              </div>

              <div>
                <h3 className="subhead">Demo parceiro (~26s)</h3>
                <p className="section-intro tight">
                  Login → inbox → aceitar pedido → locais e quadras.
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
              </div>
            </div>

            <div className="how-grid">
              <div className="how-block">
                <h3>Cliente (jogador)</h3>
                <p>
                  App Expo dual-role. Conta de seed no README do repositório
                  (seção seed / jogador).
                </p>
                <p className="note">
                  Expo <strong>não</strong> sobe no Try Live atual. Localmente:{' '}
                  <code>npm run dev -w @ludi/mobile</code> (web:{' '}
                  <code>npx expo start --web</code>).
                </p>
              </div>

              <div className="how-block">
                <h3>Parceiro + Try Live</h3>
                <p>
                  Stack demo com API <code>:3000</code> e partner-web{' '}
                  <code>:3001</code>. Conta de seed no README (parceiro).
                </p>
                <p>
                  <a
                    className="btn btn-primary"
                    href={TRY_LIVE}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Abrir Try Live
                  </a>
                </p>
                <ul>
                  <li>
                    Código:{' '}
                    <a href={REPO} target="_blank" rel="noreferrer">
                      github.com/prisoares/ludi-sports
                    </a>
                  </li>
                  <li>
                    Swagger da API: <code>/docs</code> na porta 3000
                  </li>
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
                Incluir o <strong>app Expo (cliente)</strong> no fluxo de
                demo, além do partner-web.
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
