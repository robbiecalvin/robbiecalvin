# Social previews

Run these commands from the repository root after generating or editing pages.

```sh
node tools/social/build.cjs
python3 tools/social/check.py
```

The builder uses Node.js, Playwright (tested with 1.62.1 and Chromium) and Lucide (1.8.0). Use the Playwright Chromium install or set CHROMIUM_PATH to a local Chromium executable. The independent image check uses Python 3.9+ with Pillow. Commit the generated JPEGs and HTML together. The live site needs none of these packages.

The build covers public index.html routes and skips hidden directories. A query parameter or fragment shares its page's preview. For a new page, set the canonical URL, page title and description in the HTML. Choose a short headline and Lucide icon in design.cjs or add a numbered AI lesson to topics.json. For plugin pages the benefit line comes from the first gradient subheading. Icons are covered by LUCIDE-LICENSE.txt.

Card filenames include a hash of the rendered bytes. Changes in fonts or Chromium can affect output, so review a diff before committing. Keep previously published images available for old shared posts. Check that your output has large readable headlines, clear contrast, and accurate labels.
