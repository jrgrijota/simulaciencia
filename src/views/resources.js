// «Recursos recomendados»: pocos enlaces externos, elegidos por su calidad, útiles para
// el profesorado de Física y Química de ESO y Bachillerato. Agrupados por tipo, con una
// línea de por qué merece la pena cada uno. Por ahora solo en español.
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';

const H2 = 'mt-10 mb-4 text-xl font-bold text-[#0f172a]';

export const RESOURCE_GROUPS = [
  {
    title: 'Simulaciones y laboratorios virtuales',
    items: [
      {
        name: 'PhET',
        by: 'Universidad de Colorado',
        url: 'https://phet.colorado.edu/es/',
        why: 'La referencia en simulaciones de ciencias, en español y con actividades que comparten docentes de todo el mundo.',
      },
      {
        name: 'Educaplus',
        url: 'https://www.educaplus.org/',
        why: 'Laboratorios virtuales y simuladores en español, con muchos recursos de química para la ESO.',
      },
    ],
  },
  {
    title: 'Apuntes, problemas y vídeos',
    items: [
      {
        name: 'FiQuiPedia',
        url: 'https://www.fiquipedia.es/',
        why: 'Apuntes, formulación, pizarras y exámenes de la PAU y de oposiciones resueltos, ordenados por curso y por comunidad.',
      },
      {
        name: 'FisiQuímicamente',
        url: 'https://fisiquimicamente.com/',
        why: 'Recursos de Física y Química por cursos, con ejercicios resueltos, tutoriales y ciencia de actualidad.',
      },
      {
        name: 'Aprendiendo Física con Berto Tomás',
        by: 'canal de YouTube',
        url: 'https://www.youtube.com/@aprendiendofisicaconbertot2522',
        why: 'Vídeos claros de teoría y problemas resueltos paso a paso, muy útiles para recomendar al alumnado.',
      },
    ],
  },
  {
    title: 'Datos de consulta',
    items: [
      {
        name: 'Ptable',
        url: 'https://ptable.com/?lang=es',
        why: 'Tabla periódica interactiva en español, con propiedades, isótopos y orbitales de cada elemento.',
      },
    ],
  },
  {
    title: 'Recursos y comunidad docente',
    items: [
      {
        name: 'Procomún',
        by: 'INTEF, Ministerio de Educación',
        url: 'https://procomun.intef.es/',
        why: 'Recursos educativos abiertos, que se pueden buscar por materia y nivel.',
      },
      {
        name: 'Revista Eureka sobre Enseñanza y Divulgación de las Ciencias',
        by: 'Universidad de Cádiz',
        url: 'https://revistas.uca.es/index.php/eureka',
        why: 'Artículos de didáctica de las ciencias en abierto, con propuestas que se pueden llevar al aula.',
      },
      {
        name: 'Real Sociedad Española de Física',
        url: 'https://rsef.es/',
        also: { name: 'Real Sociedad Española de Química', url: 'https://rseq.org/' },
        why: 'Olimpiadas de Física y de Química, y grupos especializados en didáctica.',
      },
    ],
  },
];

const ext = (url, text) =>
  `<a href="${url}" target="_blank" rel="noopener" class="font-bold text-[#0369a1] underline hover:text-[#075985]">${text}<span class="sr-only"> (se abre en otra pestaña)</span></a>`;

const card = (r) => `
  <li class="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm">
    <p class="text-lg leading-snug">${ext(r.url, r.name)}${r.also ? ` y ${ext(r.also.url, r.also.name)}` : ''}${r.by ? ` <span class="text-sm text-[#64748b]">· ${r.by}</span>` : ''}</p>
    <p class="mt-1.5 leading-relaxed">${r.why}</p>
  </li>`;

export function renderResources(root) {
  root.innerHTML = `
  <div class="min-h-screen bg-[#f8fafc]">
    ${siteHeaderMarkup()}

    <main class="mx-auto max-w-3xl px-4 py-10 text-[#334155]">
      <h1 class="text-3xl font-bold text-[#0f172a] sm:text-4xl">Recursos recomendados</h1>
      <p class="mt-3 text-lg leading-relaxed">
        Pocos enlaces y bien elegidos: webs que recomiendo para preparar las clases de
        Física y Química de ESO y Bachillerato. Todas son gratuitas.
      </p>
      ${RESOURCE_GROUPS.map(
        (g) => `
      <h2 class="${H2}">${g.title}</h2>
      <ul class="flex flex-col gap-3">${g.items.map(card).join('')}</ul>`,
      ).join('')}
      <p class="mt-10 text-sm leading-relaxed text-[#64748b]">
        ¿Echas en falta alguna? Escríbeme desde el enlace del pie y la tendré en cuenta.
      </p>
    </main>
    ${footerMarkup()}
  </div>`;
  return null;
}
