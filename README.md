# Mouse5 Next Page

A lightweight Tampermonkey user script that navigates to the next numbered page, episode, or chapter using the mouse forward button (`button 4` / Mouse 5) when the current URL matches predefined pattern keywords.

## Supported URL Patterns

The script checks the current URL (`location.href`) against the following keyword + separator + number patterns (case-insensitive) and increments the number by `1`:

| Keyword (`name`) | Separator | Example Match | Next URL |
| :--- | :--- | :--- | :--- |
| `page` | `/` | `.../page/2` | `.../page/3` |
| `bolum` | `-` | `.../bolum-4` | `.../bolum-5` |
| `episode` | `-` | `.../episode-1` | `.../episode-2` |
| `chapter` | `-` | `.../chapter-12` | `.../chapter-13` |
| `part` | `-` | `.../part-1` | `.../part-2` |
| `cilt` | `-` | `.../cilt-3` | `.../cilt-4` |

If none of these patterns match the current URL, the script does nothing and allows default browser behavior.

## Installation

1. Install **Tampermonkey** in your browser.
2. Open `mouse5-next-page.user.js` in this repository and click **Raw** (or copy the script into a new Tampermonkey script).
3. Save and enable the script.

## Customization

To add or modify supported URL keywords and separators, edit the `words` array inside `mouse5-next-page.user.js`:

```javascript
const words = [
    { name: "page", separator: "/" },
    { name: "bolum", separator: "-" },
    { name: "episode", separator: "-" },
    { name: "chapter", separator: "-" },
    { name: "part", separator: "-" },
    { name: "cilt", separator: "-" }
];
