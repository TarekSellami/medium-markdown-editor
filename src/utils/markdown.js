export const convertToMarkdown = (title, content) => {
  let markdown = '';
  
  if (title.trim()) {
    markdown += `# ${title}\n\n`;
  }

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = content;

  const processNode = (node) => {
    let result = '';

    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const tagName = node.tagName.toLowerCase();
      const children = Array.from(node.childNodes).map(processNode).join('');

      switch (tagName) {
        case 'h1':
          return `# ${children}\n\n`;
        case 'h2':
          return `## ${children}\n\n`;
        case 'h3':
          return `### ${children}\n\n`;
        case 'strong':
        case 'b':
          return `**${children}**`;
        case 'em':
        case 'i':
          return `*${children}*`;
        case 'blockquote':
          return `> ${children}\n\n`;
        case 'ul':
          return children + '\n';
        case 'ol':
          return children + '\n';
        case 'li':
          const parent = node.parentElement?.tagName.toLowerCase();
          const prefix = parent === 'ol' ? '1. ' : '- ';
          return `${prefix}${children}\n`;
        case 'a':
          const href = node.getAttribute('href') || '';
          return `[${children}](${href})`;
        case 'img':
          const imgSrc = node.getAttribute('src') || '';
          const imgAlt = node.getAttribute('alt') || 'Image';
          return `![${imgAlt}](${imgSrc})\n\n`;
        case 'hr':
          return `---\n\n`;
        case 'p':
          return `${children}\n\n`;
        case 'br':
          return '\n';
        case 'div':
          return `${children}\n`;
        default:
          return children;
      }
    }

    return '';
  };

  Array.from(tempDiv.childNodes).forEach(node => {
    markdown += processNode(node);
  });

  return markdown.trim();
};

export const downloadMarkdown = (title, content) => {
  const markdown = convertToMarkdown(title, content);
  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = title ? `${title.toLowerCase().replace(/\s+/g, '-')}.md` : 'document.md';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
