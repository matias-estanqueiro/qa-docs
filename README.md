# QA Docs

Web de documentación sobre calidad de software y testing, hecha con [VitePress](https://vitepress.dev).

## Uso local

```bash
npm install
npm run dev
```

## Actualizar el contenido

Las carpetas `docs/base/` y `docs/ejemplos/` se generan: no se editan a mano.

```bash
npm run sync     # copia desde ../qa-qc
npm run build    # comprueba que compile y que no haya enlaces rotos
```

Después, commit y push a `main`: GitHub Actions publica la web.
