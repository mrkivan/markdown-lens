(function() {
  // Only activate on Markdown files
  if (!window.location.href.match(/\.(md|markdown)$/i)) return;

  // 1. Prevent double rendering if script runs multiple times
  if (document.getElementById('markdown-lens-container')) return;

  // 2. Capture the raw text before clearing the document
  // We use textContent to avoid any hidden HTML tags that might interfere
  const rawText = document.body.textContent || document.body.innerText;

  // 3. Clear the default browser styling and content
  // We set the background color here to prevent a "white flash" on dark themes
  document.documentElement.style.backgroundColor = "#1c2128"; 
  document.body.innerHTML = '';
  document.body.style.margin = '0';
  document.body.style.padding = '0';
  document.body.style.backgroundColor = "#1c2128";

  // 4. Create the main container with the GitHub-compatible class
  const container = document.createElement('div');
  container.id = 'markdown-lens-container';
  container.className = 'markdown-body'; 

  // 5. Configure 'marked' for a better professional experience
  // This enables GitHub-style tables and line breaks
  marked.setOptions({
    gfm: true,
    breaks: true,
    headerIds: true,
    mangle: false
  });

  try {
    // 6. Parse and inject the Markdown
    container.innerHTML = marked.parse(rawText);
    document.body.appendChild(container);
  } catch (e) {
    console.error("Markdown Lens Error:", e);
    // Fallback if parsing fails: show the raw text
    document.body.innerText = rawText;
  }
})();