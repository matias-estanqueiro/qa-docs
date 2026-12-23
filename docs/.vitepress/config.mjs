import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

// El menú se arma con el título (primer "# ") de cada página.
function paginas(carpeta) {
  const dir = fileURLToPath(new URL(`../${carpeta}/`, import.meta.url))
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const titulo = readFileSync(dir + f, 'utf8').match(/^# (.+)$/m)?.[1] ?? f
      return {
        numero: f.split('-')[0],
        text: titulo.replace(/^\w+ · /, '').replace(/`/g, ''),
        link: `/${carpeta}/${f.replace(/\.md$/, '')}`,
      }
    })
}

const base = paginas('base')
const grupo = (text, numeros) => ({
  text,
  collapsed: false,
  items: base.filter((p) => numeros.includes(p.numero)),
})

const sidebar = [
  grupo('Introducción', ['00', '01']),
  grupo('Fundamentos', ['02', '03', '04', '05']),
  grupo('Diseño de pruebas', ['06', '07', '08', '09', '10']),
  grupo('Gestión', ['11', '12', '13']),
  grupo('Mobile y APIs', ['14', '15']),
  grupo('Automatización', ['16', '17', '18', '19', '20', '20b']),
  grupo('Carrera y trazabilidad', ['21', '99']),
  { text: 'Ejemplos', collapsed: false, items: paginas('ejemplos') },
]

// Que ninguna página nueva quede fuera del menú sin avisar.
const enMenu = new Set(sidebar.flatMap((g) => g.items.map((p) => p.link)))
for (const p of base) {
  if (!enMenu.has(p.link)) throw new Error(`Falta en el menú: ${p.link}`)
}

export default withMermaid(defineConfig({
  lang: 'es-AR',
  title: 'QA Docs',
  description: 'Base de conocimiento de QA, calidad de software y automatización de pruebas',
  base: '/qa-docs/',
  themeConfig: {
    nav: [
      { text: 'Documentación', link: '/base/00-indice-y-guia' },
      { text: 'Glosario', link: '/base/01-glosario' },
      { text: 'Ejemplos', link: '/ejemplos/tp1-login-peliculas' },
    ],
    sidebar,
    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    darkModeSwitchLabel: 'Apariencia',
    lightModeSwitchTitle: 'Cambiar a modo claro',
    darkModeSwitchTitle: 'Cambiar a modo oscuro',
    sidebarMenuLabel: 'Menú',
    returnToTopLabel: 'Volver arriba',
    notFound: {
      title: 'Página no encontrada',
      quote: 'La dirección no existe o cambió de lugar.',
      linkText: 'Ir al inicio',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            noResultsText: 'Sin resultados para',
            resetButtonTitle: 'Borrar búsqueda',
            displayDetails: 'Mostrar detalles',
            backButtonTitle: 'Cerrar búsqueda',
            footer: { selectText: 'abrir', navigateText: 'navegar', closeText: 'cerrar' },
          },
        },
      },
    },
  },
}))
