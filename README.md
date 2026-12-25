# Notes by Adi

My personal website: https://adibad.github.io/

Plain HTML, CSS and a little JavaScript. No build step: edit, push, done.

| File | What it holds |
| --- | --- |
| `index.html` | All the text. Each `<section class="note">` is one page of the notebook |
| `style.css` | The look. Colours are at the top |
| `script.js` | Today's date, tab highlighting and the DNA matching toy |
| `assets/` | Photo, CV and fonts |

## Common edits

- **News:** in `index.html`, copy an `<li>` in the News section, paste it at the top and edit it.
- **New note:** copy the block marked `NEW NOTE` in `index.html`, then add a link to it in the tabs at the top of the file.
- **CV:** replace `assets/Aditya_Badola_CV.pdf`, keeping the file name.

Preview locally with `python3 -m http.server`, then open http://localhost:8000.

Fonts: Kalam and Atkinson Hyperlegible Next, both under the SIL Open Font License (see `assets/fonts/`).
