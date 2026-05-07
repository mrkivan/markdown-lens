# Markdown Lens

**Markdown Lens** is a lightweight, high-performance Chrome extension designed to automatically render raw Markdown files into a clean, readable HTML document. It provides a focused reading experience directly within your browser, featuring a professional dark-dimmed theme optimized for high-resolution displays.

## 🚀 Features

*   **Instant Rendering:** Automatically detects and converts `.md` and `.markdown` files into styled HTML.
*   **GitHub-Inspired UI:** Uses the professional 'Dark Dimmed' theme for high readability.
*   **Local File Support:** Seamlessly view documentation saved on your hard drive.
*   **GFM Support:** Full support for GitHub Flavored Markdown, including tables, task lists, and code blocks.
*   **Fast & Private:** All processing is done locally in the browser; no data is ever collected or sent to external servers.

## 🛠️ Installation (Manual/Developer Mode)

1.  **Download** or clone this repository to your local machine.
2.  Open **Chrome** and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** using the toggle in the top right corner.
4.  Click **Load unpacked** and select the folder containing the extension files.
5.  **Important:** To view local files, click **Details** on the Markdown Lens card and toggle **Allow access to file URLs** to **ON**.

## 💻 Tech Stack

*   **Manifest V3:** Built using the latest Chrome Extension standards.
*   **JavaScript (ES6):** Lightweight content scripts for DOM manipulation.
*   **CSS3:** Custom styles for layout and centering.

## 🙏 Acknowledgments

This project would not be possible without the following open-source resources:

*   **[Marked.js](https://github.com/markedjs/marked):** Used for fast and efficient Markdown parsing.
*   **[github-markdown-css](https://github.com/sindresorhus/github-markdown-css):** The `github-markdown-dark-dimmed.css` stylesheet is used to provide the beautiful, familiar GitHub rendering style.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---