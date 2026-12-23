// Copia a docs/ solo lo que se puede publicar desde el repositorio privado qa-qc.
// Uso: npm run sync [-- /ruta/a/qa-qc]
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const origen = resolve(process.argv[2] ?? join(raiz, '..', 'qa-qc'))
const base = join(origen, 'base-conocimiento')
const ejemplos = join(origen, 'ejemplos')

if (!existsSync(base) || !existsSync(ejemplos)) {
  console.error(`No encuentro base-conocimiento/ y ejemplos/ en ${origen}`)
  process.exit(1)
}

// Lista blanca: nada fuera de estas rutas llega a la web.
const CODIGO = ['package.json', 'index.html', 'app.js', 'styles.css']
const CARPETAS = ['src', 'tests']
const LENGUAJE = { '.js': 'javascript', '.json': 'json', '.html': 'html', '.css': 'css' }

// Marcadores como <rol> o <Valor de negocio> fuera del código: sin escapar,
// Vue los toma como etiquetas HTML y la compilación falla.
function escaparMarcadores(texto) {
  let cerca = null
  return texto.split('\n').map((linea) => {
    const marca = linea.match(/^\s*(?:>\s*)*(`{3,}|~{3,})/)?.[1]
    if (marca) {
      if (!cerca) cerca = marca
      else if (marca.startsWith(cerca)) cerca = null
      return linea
    }
    if (cerca) return linea
    // El primer grupo es código en línea y se deja igual.
    return linea.replace(/(`+[^`]*`+)|<(?!\/?(?:br|b|details|summary)\b)(?=\/?\p{L})/gu,
      (_, codigo) => codigo ?? '&lt;')
  }).join('\n')
}

const destinoBase = join(raiz, 'docs', 'base')
const destinoEjemplos = join(raiz, 'docs', 'ejemplos')
for (const carpeta of [destinoBase, destinoEjemplos]) {
  rmSync(carpeta, { recursive: true, force: true })
  mkdirSync(carpeta, { recursive: true })
}

const paginas = readdirSync(base).filter((f) => f.endsWith('.md'))
for (const archivo of paginas) {
  const texto = escaparMarcadores(readFileSync(join(base, archivo), 'utf8'))
    .replace(/\]\(\.\.\/ejemplos\/([\w-]+)\/?\)/g, '](../ejemplos/$1.md)')
  writeFileSync(join(destinoBase, archivo), texto)
}

const proyectos = readdirSync(ejemplos, { withFileTypes: true }).filter((d) => d.isDirectory())
for (const { name } of proyectos) {
  const dir = join(ejemplos, name)
  const readme = escaparMarcadores(readFileSync(join(dir, 'README.md'), 'utf8'))
    .replace(/\]\(\.\.\/\.\.\/base-conocimiento\//g, '](../base/')

  const archivos = CODIGO.filter((f) => existsSync(join(dir, f)))
  for (const carpeta of CARPETAS) {
    if (!existsSync(join(dir, carpeta))) continue
    archivos.push(...readdirSync(join(dir, carpeta))
      .filter((f) => extname(f) in LENGUAJE)
      .map((f) => `${carpeta}/${f}`))
  }

  const bloques = archivos.map((ruta) => {
    const codigo = readFileSync(join(dir, ruta), 'utf8').trimEnd()
    return `### \`${ruta}\`\n\n\`\`\`\`${LENGUAJE[extname(ruta)]}\n${codigo}\n\`\`\`\``
  })

  writeFileSync(join(destinoEjemplos, `${name}.md`),
    `${readme.trimEnd()}\n\n## Código fuente\n\n${bloques.join('\n\n')}\n`)
}

console.log(`Copiadas ${paginas.length} páginas y ${proyectos.length} ejemplos desde ${origen}`)
