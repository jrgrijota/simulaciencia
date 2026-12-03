// «Recursos recomendados»: pocos enlaces externos, elegidos por su calidad, útiles para
// el profesorado de Física y Química de ESO y Bachillerato. Agrupados por tipo, cada uno
// con su logo (copias locales en public/recursos/, para no cargar nada de otras webs) y
// una línea de por qué merece la pena. Los canales de vídeo y los pódcast llevan un
// icono en lugar de logo. Por ahora solo en español.
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';

// mark: { logo } (archivo en /recursos/), o { icon: 'youtube' | 'podcast' | 'journal' },
// con { cover } (imagen cuadrada del canal o del pódcast) si la hay.
export const RESOURCE_GROUPS = [
  {
    id: 'simulaciones',
    title: 'Simulaciones y herramientas',
    items: [
      {
        name: 'PhET',
        by: 'Universidad de Colorado',
        url: 'https://phet.colorado.edu/es/',
        logo: 'phet.webp',
        why: 'La referencia en simulaciones de ciencias, en español y con actividades que comparten docentes de todo el mundo.',
      },
      {
        name: 'Educaplus',
        url: 'https://www.educaplus.org/',
        logo: 'educaplus.webp',
        why: 'Laboratorios virtuales y simuladores en español, con muchos recursos de química para la ESO.',
      },
      {
        name: 'Ptable',
        url: 'https://ptable.com/?lang=es',
        logo: 'ptable.svg',
        why: 'Tabla periódica interactiva en español, con propiedades, isótopos y orbitales de cada elemento.',
      },
    ],
  },
  {
    id: 'apuntes',
    title: 'Apuntes, problemas y vídeos',
    items: [
      {
        name: 'FiQuiPedia',
        url: 'https://www.fiquipedia.es/',
        logo: 'fiquipedia.webp',
        why: 'Apuntes, formulación, pizarras y exámenes de la PAU y de oposiciones resueltos, ordenados por curso y por comunidad.',
      },
      {
        name: 'FisiQuímicamente',
        url: 'https://fisiquimicamente.com/',
        logo: 'fisiquimicamente.webp',
        why: 'Recursos de Física y Química por cursos, con ejercicios resueltos, tutoriales y ciencia de actualidad.',
      },
      {
        name: 'Quimitube',
        url: 'https://www.quimitube.com/',
        logo: 'quimitube.webp',
        why: 'Toda la química de 2.º de Bachillerato en vídeos, con ejercicios de selectividad resueltos.',
      },
      {
        name: 'Aprendiendo Física con Berto Tomás',
        url: 'https://aprendiendofisicac.wixsite.com/my-site',
        logo: 'berto.webp',
        why: 'Guías, cuadernos, ilustraciones y juegos de física hechos por un profesor, con un diseño muy cuidado.',
      },
    ],
  },
  {
    id: 'divulgacion',
    title: 'Divulgación',
    items: [
      {
        name: 'Amautas',
        by: 'Canal de YouTube',
        url: 'https://www.youtube.com/@somosamautas',
        icon: 'youtube',
        cover: 'amautas.webp',
        why: 'Cursos y charlas de física y astronomía con investigadores como Javier Santaolalla o Héctor Socas-Navarro.',
      },
      {
        name: 'Date un Vlog',
        by: 'Canal de YouTube',
        url: 'https://www.youtube.com/@dateunvlog',
        icon: 'youtube',
        cover: 'dateunvlog.webp',
        why: 'Física de partículas, cuántica y cosmología contadas de forma cercana y divertida.',
      },
      {
        name: 'Coffee Break: Señal y Ruido',
        by: 'Pódcast',
        url: 'https://podcasts.apple.com/es/podcast/coffee-break-se%C3%B1al-y-ruido/id1028912310',
        icon: 'podcast',
        cover: 'coffeebreak.webp',
        why: 'Tertulia semanal de actualidad científica con investigadores, sobre todo de astrofísica.',
      },
      {
        name: 'Oscilador Armónico',
        by: 'Pódcast del IFIC (CSIC y Universitat de València)',
        url: 'https://www.ivoox.com/podcast-oscilador-armonico_sq_f11799533_1.html',
        icon: 'podcast',
        cover: 'oscilador.webp',
        why: 'Física contada por quienes la investigan, en episodios cortos y fáciles de seguir.',
      },
      {
        name: 'A Ciencia Cierta',
        by: 'Pódcast',
        url: 'https://www.ivoox.com/podcast-a-ciencia-cierta_sq_f1286369_1.html',
        icon: 'podcast',
        cover: 'acienciacierta.webp',
        why: 'Tertulia científica dirigida por Antonio Rivera, con temas variados de actualidad.',
      },
    ],
  },
  {
    id: 'docentes',
    title: 'Recursos y comunidad docente',
    items: [
      {
        name: 'Procomún',
        by: 'INTEF, Ministerio de Educación',
        url: 'https://procomun.intef.es/',
        logo: 'procomun.webp',
        why: 'Recursos educativos abiertos, que se pueden buscar por materia y nivel.',
      },
      {
        name: 'Revista Eureka',
        by: 'Universidad de Cádiz',
        url: 'https://revistas.uca.es/index.php/eureka',
        icon: 'journal',
        why: 'Revista sobre enseñanza y divulgación de las ciencias, en abierto, con propuestas que se pueden llevar al aula.',
      },
      {
        name: 'Real Sociedad Española de Física',
        url: 'https://rsef.es/',
        logo: 'rsef.webp',
        why: 'Olimpiada de Física y grupos especializados en didáctica.',
      },
      {
        name: 'Real Sociedad Española de Química',
        url: 'https://rseq.org/',
        logo: 'rseq.webp',
        why: 'Olimpiada de Química y grupos especializados en didáctica.',
      },
    ],
  },
];

const YOUTUBE = `<svg viewBox="0 0 48 34" class="h-8 w-11" aria-hidden="true"><rect width="48" height="34" rx="9" fill="#e11d27"/><path d="M19 10v14l12-7z" fill="#fff"/></svg>`;
const YOUTUBE_SMALL = `<svg viewBox="0 0 48 34" class="h-3.5 w-5" aria-hidden="true"><rect width="48" height="34" rx="9" fill="#e11d27"/><path d="M19 10v14l12-7z" fill="#fff"/></svg>`;
const TILE = {
  youtube: { bg: '#fef2f2', mark: YOUTUBE, label: 'YouTube' },
  podcast: { bg: '#f5f3ff', mark: '<i data-lucide="mic" class="h-8 w-8 text-[#7c3aed]"></i>', label: 'Pódcast' },
  journal: { bg: '#ecfeff', mark: '<i data-lucide="book-open" class="h-8 w-8 text-[#0e7490]"></i>', label: 'Revista' },
};

const host = (url) => new URL(url).hostname.replace(/^www\./, '');

function markArea(r) {
  if (r.logo) {
    return `<div class="flex w-24 shrink-0 items-center justify-center border-r border-[#f1f5f9] bg-white p-3 sm:h-24 sm:w-auto sm:border-r-0 sm:border-b sm:px-6">
      <img src="/recursos/${r.logo}" alt="" loading="lazy" class="max-h-12 max-w-full object-contain sm:max-h-14 sm:max-w-[75%]">
    </div>`;
  }
  const t = TILE[r.icon];
  if (r.cover) {
    return `<div class="flex w-24 shrink-0 items-center justify-center gap-3 border-r border-[#f1f5f9] p-3 sm:h-24 sm:w-auto sm:justify-start sm:border-r-0 sm:border-b sm:px-5" style="background:${t.bg}">
      <img src="/recursos/${r.cover}" alt="" loading="lazy" width="56" height="56" class="h-14 w-14 shrink-0 object-cover shadow-sm ${r.icon === 'youtube' ? 'rounded-full' : 'rounded-lg'}">
      <span class="hidden items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-[#475569] sm:flex">${r.icon === 'youtube' ? YOUTUBE_SMALL : '<i data-lucide="mic" class="h-4 w-4 text-[#7c3aed]"></i>'}${t.label}</span>
    </div>`;
  }
  return `<div class="flex w-24 shrink-0 items-center justify-center gap-3 border-r border-[#f1f5f9] p-3 sm:h-24 sm:w-auto sm:border-r-0 sm:border-b sm:px-6" style="background:${t.bg}">
      ${t.mark}
      <span class="hidden text-sm font-bold uppercase sm:inline tracking-wide text-[#475569]">${t.label}</span>
    </div>`;
}

const card = (r) => `
  <li>
    <a href="${r.url}" target="_blank" rel="noopener" class="group flex h-full overflow-hidden sm:flex-col rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#7dd3fc] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369a1]">
      ${markArea(r)}
      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <h3 class="text-base font-bold leading-snug text-[#0f172a] group-hover:text-[#0369a1]">${r.name}</h3>
        ${r.by ? `<p class="mt-0.5 text-xs text-[#64748b]">${r.by}</p>` : ''}
        <p class="mt-2 flex-1 text-sm leading-relaxed text-[#334155]">${r.why}</p>
        <p class="mt-3 flex items-center sm:mt-4 gap-1.5 text-xs font-bold text-[#0369a1]">
          ${host(r.url)} <i data-lucide="external-link" class="h-3.5 w-3.5"></i>
          <span class="sr-only">(se abre en otra pestaña)</span>
        </p>
      </div>
    </a>
  </li>`;

export function renderResources(root) {
  root.innerHTML = `
  <div class="min-h-screen bg-[#f8fafc]">
    ${siteHeaderMarkup({ current: 'recursos' })}

    <main class="mx-auto max-w-6xl px-4 py-10 text-[#334155] sm:py-14">
      <header class="max-w-3xl">
        <h1 class="text-3xl font-bold text-[#0f172a] sm:text-4xl">Recursos recomendados</h1>
        <p class="mt-3 text-lg leading-relaxed">
          Pocos enlaces y bien elegidos: webs, canales y pódcast que recomiendo para preparar las clases
          de Física y Química de ESO y Bachillerato, o para recomendar al alumnado. Todos son gratuitos.
        </p>
      </header>
      <nav aria-label="Tipos de recurso" class="mt-6 flex flex-wrap gap-2">
        ${RESOURCE_GROUPS.map((g) => `<a href="#${g.id}" data-jump class="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-sm font-bold text-[#334155] hover:border-[#0369a1] hover:text-[#0369a1]">${g.title}</a>`).join('')}
      </nav>
      ${RESOURCE_GROUPS.map(
        (g) => `
      <section id="${g.id}" aria-labelledby="${g.id}-titulo" class="mt-12 scroll-mt-20">
        <h2 id="${g.id}-titulo" class="mb-5 text-xl font-bold text-[#0f172a] sm:text-2xl">${g.title}</h2>
        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${g.items.map(card).join('')}</ul>
      </section>`,
      ).join('')}
      <p class="mt-14 text-sm leading-relaxed text-[#64748b]">
        ¿Echas en falta alguno? Escríbeme desde el enlace del pie y lo tendré en cuenta.
      </p>
    </main>
    ${footerMarkup()}
  </div>`;

  // Los saltos a cada sección desplazan la página sin cambiar la dirección (un cambio de
  // #… dispara popstate y el router volvería a dibujar la página arriba).
  root.querySelectorAll('a[data-jump]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      root.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }),
  );
  return null;
}
