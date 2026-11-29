# Sistema de traducción (ES / EN)

## Textos de la interfaz

Todos los textos de las secciones (hero, experiencia, habilidades, proyectos, formación, contacto, CTAs, footer…)
viven en dos ficheros con **las mismas claves**:

- `src/locales/es.json`
- `src/locales/en.json`

Los componentes leen el idioma de la URL (`/en/...` = inglés, el resto = español) con `useTranslations()`.
Si añades una clave, añádela en los dos ficheros: si falta, `t()` devuelve la propia clave y se vería en pantalla.

Datos de contacto (teléfono, email, WhatsApp, endpoint del formulario) están centralizados en `src/utils/contact.ts`.

## Blog

| Idioma | Carpeta | URL |
|---|---|---|
| Español | `src/content/blog/` | `/blog/<slug>` |
| Inglés | `src/content/blog-en/` | `/en/blog/<slug>` |

Para traducir un artículo:

1. Copia `src/content/blog/<slug>.md` a `src/content/blog-en/<slug>.md` **con el mismo nombre de archivo**.
2. Traduce `title`, `description`, `tags` y el contenido. Los enlaces internos a la home deben ser `/en#contacto`.
3. Listo: el selector de idioma, `hreflang`, los sitemaps y el listado `/en/blog` lo detectan automáticamente.

Un artículo **sin** traducción no se publica bajo `/en/`; el selector de idioma envía a `/en/blog` y los
sitemaps no anuncian alternativa en inglés (así no se generan URLs que devuelvan 404).

Estado actual: los 53 artículos tienen traducción al inglés en `src/content/blog-en/`, y las páginas de proyecto
(`/proyectos` y `/en/proyectos`) salen de los datos bilingües de `src/data/projects.ts`.

## Script de traducción automática (opcional)

`npm run translate:blogs` traduce los artículos con LibreTranslate y guarda el resultado en `src/content/blog-en/`.
La traducción automática de contenido técnico necesita revisión humana antes de publicarse.
