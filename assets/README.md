# assets

Images used by the pages under `knowledge/`. Layout and rules: [CONVENTIONS.md](../CONVENTIONS.md#images) (日本語: [CONVENTIONS.ja.md](../CONVENTIONS.ja.md#画像)).

```
assets/uefn/<category>/<PageName>/<name>.png        same image for both languages
assets/uefn/<category>/<PageName>/<name>.ja.png     Japanese editor UI
assets/uefn/<category>/<PageName>/<name>.en.png     English editor UI
```
`tools/check_docs.py` checks that every image link resolves, has alt text, is under 600 KB, and that every file here is used.
