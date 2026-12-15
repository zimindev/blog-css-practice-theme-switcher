# CSS Practice: A Theme Switcher with light-dark() 🌗

![CSS Practice: A Theme Switcher with light-dark()](cover.png)

> A light, dark and system theme switcher on light-dark(), color-scheme and :has(), with four lines of JavaScript for memory.

📖 Read on the blog: [blog.zimin.dev/css-practice-theme-switcher-with-light-dark](https://blog.zimin.dev/css-practice-theme-switcher-with-light-dark/)

▶️ Live demo: [zimindev.github.io/blog-css-practice-theme-switcher](https://zimindev.github.io/blog-css-practice-theme-switcher/)

Hi, friends! In [the article about CSS variables](https://blog.zimin.dev/css-variables-custom-properties-and-dark-theme/) we switched the theme with JavaScript. Today the browser does almost everything itself.

## HTML: three radio buttons

```html
<fieldset class="themes">
  <legend>Theme</legend>
  <label><input type="radio" name="theme" value="system" checked> System</label>
  <label><input type="radio" name="theme" value="light"> Light</label>
  <label><input type="radio" name="theme" value="dark"> Dark</label>
</fieldset>

<article class="panel">
  <h2>Hello!</h2>
  <p>The colours come from one function.</p>
  <button type="button">Button</button>
</article>
```

## The light-dark() function

The first colour is for the light theme, the second is for the dark one. The choice depends on `color-scheme`.

```css
:root {
  color-scheme: light dark; /* as in the system */

  --bg: light-dark(#ffffff, #0d1117);
  --panel: light-dark(#f0f3f6, #161b22);
  --text: light-dark(#24292f, #e6edf3);
  --main: light-dark(#8250df, #a371f7);
}

:root:has([value="light"]:checked) { color-scheme: light; }
:root:has([value="dark"]:checked)  { color-scheme: dark; }

body {
  color: var(--text);
  background: var(--bg);
}
```

Standard elements, such as fields and scrollbars, change the theme too.

## The look

```css
.themes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 24px;
  padding: 12px;
  border: 1px solid var(--main);
  border-radius: 14px;
}

.themes label {
  padding: 8px 16px;
  border-radius: 10px;
  cursor: pointer;
}

.themes label:has(:checked) { color: light-dark(#fff, #0d1117); background: var(--main); }
.themes input { accent-color: currentColor; }

.panel {
  padding: 24px;
  background: var(--panel);
  border-radius: 16px;
}

.panel button {
  padding: 10px 20px;
  font: inherit;
  color: light-dark(#fff, #0d1117);
  background: var(--main);
  border: 0;
  border-radius: 10px;
}
```

## Remember the choice

```javascript
const saved = localStorage.getItem('theme');
if (saved) document.querySelector('[value="' + saved + '"]').checked = true;

document.querySelector('.themes').addEventListener('change', (event) => {
  localStorage.setItem('theme', event.target.value);
});
```

If the theme flashes during loading, put this script right after the switcher in the HTML and not at the end of the page.

Read more: [light-dark() on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark).

## Code examples

The demo is in `index.html` and `style.css`. All snippets from the article as separate files:

- [01-html-three-radio-buttons.html](examples/01-html-three-radio-buttons.html)
- [02-the-light-dark-function.css](examples/02-the-light-dark-function.css)
- [03-the-look.css](examples/03-the-look.css)
- [04-remember-the-choice.js](examples/04-remember-the-choice.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
