# Yichen Guo Academic Homepage

This repository hosts the academic homepage for `https://yichenguo0904.com`.

The root site uses the [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) Jekyll template. The previous Hexo/Butterfly site from `/Users/eason/code/Blog` is preserved as a static blog under `/blog/` and remains directly accessible without a homepage navigation entry.

## Edit Content

- Homepage content: `_pages/about.md`
- Site metadata and sidebar profile: `_config.yml`
- Header navigation: `_data/navigation.yml`
- Custom domain: `CNAME`
- Preserved blog output: `blog/`

## Run Locally

```bash
bash run_server.sh
```

Then open `http://127.0.0.1:4000`.

## Refresh The Blog Copy

From `/Users/eason/code/Blog`, regenerate the Hexo blog into this repository's `blog/` directory with the migration override:

```bash
npx hexo generate --config _config.yml,_config.butterfly.yml,/Users/eason/code/academic/eason-hk-barcelona.github.io/tools/hexo-blog-migration.yml
```

After regenerating, normalize the asset paths and restore the Twikoo settings with the following command.

```bash
bash /Users/eason/code/academic/eason-hk-barcelona.github.io/tools/fix-blog-paths.sh
```

The comment widget and count use `https://comments.yichenguo0904.com/`. The loader uses Twikoo 2.0.20 from npmmirror and tries the same version from jsDelivr on failure or after four seconds. When it reports a loading error or the widget fails to appear within 12 seconds, `assets/js/blog-comments.js` offers a public GitHub issue, a per-page issue search, and private email. GitHub links contain the page title and canonical path only. The fallback never submits a visitor's text or contact information. The live comments use the full /blog/ pathname. The two surviving pre-migration posts already have matching records in Atlas. Keep the prefix for both the comment list and its count.

## Acknowledgements

- AcadHomepage is based on the work in `RayeRen/acad-homepage.github.io`.
- The preserved blog uses Hexo and the Butterfly theme.
