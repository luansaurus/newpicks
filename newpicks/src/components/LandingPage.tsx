'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Target,
  Users,
  Trophy,
  Eye,
  LineChart,
  Palette,
  ArrowRight,
  CheckCircle2,
  Lock,
  Radio,
  Clock,
  type LucideIcon,
} from 'lucide-react';

// Mesmo valor padrão do ThemeContext do app
const DEFAULT_PRIMARY = '#22c55e';

// Cores de exemplo para o seletor "cor do seu time"
const TEAM_COLORS = [
  { name: 'Verde', hex: '#22c55e' },
  { name: 'Vermelho', hex: '#ef4444' },
  { name: 'Azul', hex: '#3b82f6' },
  { name: 'Amarelo', hex: '#facc15' },
  { name: 'Laranja', hex: '#f97316' },
  { name: 'Roxo', hex: '#a855f7' },
  { name: 'Ciano', hex: '#06b6d4' },
];

// Mesma regra do login/cadastro: texto escuro em cores claras, claro em cores escuras
function textOn(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155 ? '#0f172a' : '#ffffff';
}

type Feature = { icon: LucideIcon; title: string; description: string };

const FEATURES: Feature[] = [
  {
    icon: Target,
    title: 'Palpite cada jogo',
    description:
      'Navegue por datas e fases, da fase de grupos ao mata-mata, preencha os placares e salve todos os palpites de uma vez.',
  },
  {
    icon: Users,
    title: 'Ligas customizadas',
    description:
      'Crie uma liga para a firma, a família ou os amigos, com senha se quiser, e defina quanto vale cada tipo de acerto.',
  },
  {
    icon: Trophy,
    title: 'Ranking oficial',
    description:
      'Acompanhe sua posição na Liga Global, veja se subiu ou caiu e confira os campeões de cada competição no histórico.',
  },
  {
    icon: Eye,
    title: 'Espião e comparação',
    description:
      'Espie os palpites dos rivais, jogo a jogo, e coloque o seu lado a lado com o deles na Comparação Direta.',
  },
  {
    icon: LineChart,
    title: 'Seu desempenho',
    description:
      'Total de pontos, média por dia e por jogo, melhor dia e consistência, tudo em gráficos de evolução.',
  },
  {
    icon: Palette,
    title: 'Com a cor do seu time',
    description:
      'No cadastro você escolhe seu time e o app inteiro assume a cor dele. Pode testar logo aqui embaixo.',
  },
];

const SCORING = [
  { pts: '5', title: 'Cravou o placar', text: 'Os dois placares exatos.', color: 'text-green-400', border: 'border-green-500/40', bg: 'bg-green-500/10' },
  { pts: '3', title: 'Vencedor + saldo', text: 'Acertou quem ganhou e a diferença de gols.', color: 'text-blue-400', border: 'border-blue-500/40', bg: 'bg-blue-500/10' },
  { pts: '2', title: 'Apenas vencedor', text: 'Acertou quem ganhou (ou o empate).', color: 'text-yellow-400', border: 'border-yellow-500/40', bg: 'bg-yellow-500/10' },
  { pts: '0', title: 'Errou', text: 'Resultado diferente do palpite.', color: 'text-red-400', border: 'border-red-500/40', bg: 'bg-red-500/10' },
];

// Exemplos do card de prévia (resultado real vs palpite → pontos)
const PREVIEW_GAMES = [
  { home: 'BRA', away: 'ARG', real: '2 – 1', pick: '2 – 1', pts: 5, color: 'text-green-400', badge: 'bg-green-500/20 border-green-500/30', card: 'border-green-500/60 bg-green-500/10' },
  { home: 'FRA', away: 'ESP', real: '3 – 1', pick: '2 – 0', pts: 3, color: 'text-blue-400', badge: 'bg-blue-500/20 border-blue-500/30', card: 'border-blue-500/60 bg-blue-500/10' },
  { home: 'ENG', away: 'GER', real: '2 – 0', pick: '1 – 0', pts: 2, color: 'text-yellow-400', badge: 'bg-yellow-500/20 border-yellow-500/30', card: 'border-yellow-500/60 bg-yellow-500/10' },
  { home: 'POR', away: 'NED', real: '0 – 1', pick: '2 – 0', pts: 0, color: 'text-red-400', badge: 'bg-red-500/20 border-red-500/30', card: 'border-red-500/60 bg-red-500/10' },
];

const PERKS = ['Ligas privadas com senha', 'Funciona no celular e no PC', 'Tema com a cor do seu time'];

export default function LandingPage() {
  const [primary, setPrimary] = useState(DEFAULT_PRIMARY);
  const onPrimary = textOn(primary);
  const total = PREVIEW_GAMES.reduce((sum, g) => sum + g.pts, 0);

  // A cor escolhida vale só para esta página (o app salva a do time depois do cadastro)
  const themeStyle = { '--color-primary': primary } as React.CSSProperties;

  const primaryButton =
    'inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-medium uppercase tracking-wider text-base whitespace-nowrap transition-all hover:brightness-110 active:scale-[0.98]';

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden" style={themeStyle}>
      {/* Brilho de fundo na cor do tema (igual ao login) */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20 blur-[120px] transition-colors duration-700"
        style={{ background: 'radial-gradient(circle at 50% 30%, var(--color-primary), transparent 70%)' }}
      />

      {/* Header */}
      <header className="border-b border-slate-800/20 sticky top-0 z-50 backdrop-blur-md shadow-md bg-slate-950/90">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-lg sm:text-xl uppercase tracking-wider">
            Arena<span className="text-primary transition-colors duration-700">Picks</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="px-3 sm:px-4 py-2 whitespace-nowrap text-sm font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
            >
              Entrar
            </Link>
            <Link
              href="/signup"
              className="px-3 sm:px-4 py-2 whitespace-nowrap rounded-lg text-sm font-bold uppercase tracking-wider bg-primary hover:brightness-110 active:scale-95 transition-all"
              style={{ color: onPrimary }}
            >
              Criar conta
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <section className="pt-14 pb-14 sm:pt-20 sm:pb-20 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] border border-primary/30 bg-primary/10 text-primary mb-6">
            <Trophy size={14} /> Bolão de futebol
          </span>

          <h1 className="text-4xl sm:text-6xl font-medium leading-[1.1] tracking-tight max-w-3xl">
            Cravou o placar? Então o ranking é <span className="text-primary transition-colors duration-700">seu.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
            Palpite os resultados dos jogos, ganhe pontos a cada acerto e dispute o topo com seus amigos em ligas próprias.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Link
              href="/signup"
              className={`${primaryButton} w-full sm:w-auto bg-primary shadow-[0_0_30px_-8px_var(--color-primary)]`}
              style={{ color: onPrimary }}
            >
              Criar minha conta <ArrowRight size={18} />
            </Link>
            <a
              href="#recursos"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-medium uppercase tracking-wider text-base bg-card border border-border text-white hover:bg-slate-700/50 active:scale-[0.98] transition-all"
            >
              Ver como funciona
            </a>
          </div>

          {/* Prévia: Jogos de Hoje */}
          <div className="mt-14 w-full max-w-md">
            <div className="bg-card border border-border rounded-3xl p-5 text-left shadow-2xl relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-medium tracking-wide text-white">Jogos de Hoje</h3>
                  <span className="flex items-center gap-1.5 text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                    Encerrado
                  </span>
                </div>

                <div className="space-y-2.5">
                  {PREVIEW_GAMES.map((g) => (
                    <div key={g.home} className={`flex items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-3 ${g.card}`}>
                      <div>
                        <p className="font-bold text-base tracking-wide text-white">
                          {g.home} <span className="text-slate-500 font-normal">x</span> {g.away}
                        </p>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                          Placar <span className="text-slate-300">{g.real}</span>
                          <span className="mx-1.5">•</span>
                          Palpite <span className="text-slate-300">{g.pick}</span>
                        </p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-md border text-sm font-bold ${g.color} ${g.badge}`}>
                        {g.pts > 0 ? '+' : ''}{g.pts}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Pontuação do dia</span>
                  <span className="text-2xl font-medium text-primary transition-colors duration-700">
                    {total} <span className="text-xs text-slate-500">pts</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cor do time */}
        <section className="py-14 border-t border-border">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-wide">O app veste a camisa do seu time</h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Ao criar a conta, você escolhe seu time e o ArenaPicks inteiro assume a cor dele. Escolha uma cor e veja esta página mudar.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3" role="radiogroup" aria-label="Cor do time">
            {TEAM_COLORS.map((c) => {
              const active = c.hex === primary;
              return (
                <button
                  key={c.hex}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => setPrimary(c.hex)}
                  className={`w-11 h-11 rounded-full border-2 transition-all active:scale-90 ${
                    active ? 'border-white scale-110 shadow-lg' : 'border-slate-700 hover:border-slate-400'
                  }`}
                  style={{ backgroundColor: c.hex, boxShadow: active ? `0 0 20px -2px ${c.hex}` : undefined }}
                />
              );
            })}
          </div>
        </section>

        {/* Recursos */}
        <section id="recursos" className="py-14 border-t border-border scroll-mt-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-wide">Tudo para a competição inteira</h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Palpite rápido, ranking justo e ferramentas para provocar seus rivais.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 text-primary transition-colors duration-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-medium tracking-wider text-white mb-1.5">{feat.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pontuação */}
        <section className="py-14 border-t border-border">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-wide">Como os pontos funcionam</h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Cada palpite vale a maior categoria em que ele se encaixa. Valores padrão: em ligas customizadas você muda tudo.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SCORING.map((s) => (
              <div
                key={s.title}
                className={`border-2 rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center ${s.border} ${s.bg}`}
              >
                <span className={`text-4xl sm:text-5xl font-medium mb-1 ${s.color}`}>{s.pts}</span>
                <span className="font-bold text-xs uppercase tracking-wider text-white mb-1">{s.title}</span>
                <span className="text-xs text-slate-400 leading-snug font-light">{s.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-slate-400">
            <span className="flex items-center justify-center gap-1.5 bg-card border border-border rounded-xl px-3 py-2.5 text-center">
              <Trophy size={14} className="text-primary shrink-0" /> Mata-mata pode valer mais (multiplicador)
            </span>
            <span className="flex items-center justify-center gap-1.5 bg-card border border-border rounded-xl px-3 py-2.5 text-center">
              <Radio size={14} className="text-primary shrink-0" /> Bônus por acertar o vencedor dos pênaltis
            </span>
            <span className="flex items-center justify-center gap-1.5 bg-card border border-border rounded-xl px-3 py-2.5 text-center">
              <Lock size={14} className="text-primary shrink-0" /> Cada jogo trava 15 min antes do início
            </span>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-14">
          <div className="bg-card border border-border rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 pointer-events-none opacity-20 blur-[100px] transition-colors duration-700"
              style={{ background: 'radial-gradient(circle at 50% 0%, var(--color-primary), transparent 70%)' }}
            />
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-4xl font-medium tracking-tight mb-3">
                Pronto para entrar na <span className="text-primary transition-colors duration-700">Arena?</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto mb-6">
                Crie sua conta, escolha seu time e comece a cravar placares.
              </p>
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-400 mb-8">
                {PERKS.map((perk) => (
                  <span key={perk} className="flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="text-primary" /> {perk}
                  </span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/signup"
                  className={`${primaryButton} w-full sm:w-auto bg-primary shadow-[0_0_30px_-8px_var(--color-primary)]`}
                  style={{ color: onPrimary }}
                >
                  Criar conta <ArrowRight size={18} />
                </Link>
                <Link
                  href="/login"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-medium uppercase tracking-wider text-base whitespace-nowrap bg-slate-900 border border-border text-white hover:bg-slate-800 active:scale-[0.98] transition-all"
                >
                  Já tenho conta
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-1.5 text-center">
          <span className="font-display font-bold text-base uppercase tracking-wider">
            Arena<span className="text-primary transition-colors duration-700">Picks</span>
          </span>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
            <Clock size={12} /> Para quem leva o palpite a sério
          </p>
        </div>
      </footer>
    </div>
  );
}
