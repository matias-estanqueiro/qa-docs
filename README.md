# QA Docs

Web de documentación sobre calidad de software y testing, hecha con [VitePress](https://vitepress.dev).

## Uso local

```bash
npm install
npm run dev
```

## Editar el contenido

Las páginas están en `docs/base/` y se editan directamente ahí. El número del
nombre de archivo define el orden y el grupo del menú (`docs/.vitepress/config.mjs`);
el título sale del encabezado de cada página.

Los marcadores como `<rol>` fuera de bloques de código se escriben `&lt;rol>`.

```bash
npm run build    # comprueba que compile y que no haya enlaces rotos
```

Al hacer push a `main`, GitHub Actions publica la web.
