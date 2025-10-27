import React, { useState, useRef } from 'react';
import Toolbar from './Toolbar';
import ImageDialog from './ImageDialog';
import LinkDialog from './LinkDialog';
import { downloadMarkdown } from '../utils/markdown';
import '../styles/editor.css';

const Editor = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [activeFormats, setActiveFormats] = useState({});
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const contentRef = useRef(null);

  const updateActiveFormats = () => {
    const formats = {};
    
    const selection = window.getSelection();
    let isInHeading = false;
    let isInBlockquote = false;
    
    if (selection.rangeCount > 0) {
      let node = selection.anchorNode;
      while (node && node !== contentRef.current) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const tagName = node.tagName?.toLowerCase();
          if (tagName === 'h1') {
            formats.h1 = true;
            isInHeading = true;
          }
          if (tagName === 'h2') {
            formats.h2 = true;
            isInHeading = true;
          }
          if (tagName === 'h3') {
            formats.h3 = true;
            isInHeading = true;
          }
          if (tagName === 'blockquote') {
            formats.blockquote = true;
            isInBlockquote = true;
          }
        }
        node = node.parentNode;
      }
    }

    // Only check bold/italic if not in a heading or blockquote
    if (!isInHeading && !isInBlockquote) {
      formats.bold = document.queryCommandState('bold');
      formats.italic = document.queryCommandState('italic');
    }
    
    formats.insertUnorderedList = document.queryCommandState('insertUnorderedList');
    formats.insertOrderedList = document.queryCommandState('insertOrderedList');

    setActiveFormats(formats);
  };

  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
    contentRef.current?.focus();
    updateActiveFormats();
  };

  const toggleHeading = (level) => {
    const tag = `<h${level}>`;
    const isActive = activeFormats[`h${level}`];
    
    if (isActive) {
      formatText('formatBlock', '<p>');
    } else {
      formatText('formatBlock', tag);
    }
  };

  const toggleBlockquote = () => {
    const selection = window.getSelection();
    if (selection.rangeCount === 0) return;

    let node = selection.anchorNode;
    let blockquote = null;

    while (node && node !== contentRef.current) {
      if (node.nodeType === Node.ELEMENT_NODE && node.tagName?.toLowerCase() === 'blockquote') {
        blockquote = node;
        break;
      }
      node = node.parentNode;
    }

    if (blockquote) {
      const parent = blockquote.parentNode;
      while (blockquote.firstChild) {
        parent.insertBefore(blockquote.firstChild, blockquote);
      }
      parent.removeChild(blockquote);
    } else {
      formatText('formatBlock', '<blockquote>');
    }
    
    updateActiveFormats();
  };

  const insertImage = () => {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      window.savedImageRange = selection.getRangeAt(0);
    }
    setShowImageDialog(true);
  };

  const handleInsertImage = () => {
    if (imageUrl.trim()) {
      if (window.savedImageRange) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(window.savedImageRange);
      }
      
      document.execCommand('insertHTML', false, `<img src="${imageUrl}" alt="Image" style="max-width: 100%; height: auto; margin: 1.5rem 0;" /><p><br></p>`);
      contentRef.current?.focus();
      setShowImageDialog(false);
      setImageUrl('');
      window.savedImageRange = null;
    }
  };

  const handleCancelImage = () => {
    setShowImageDialog(false);
    setImageUrl('');
  };

  const insertLink = () => {
    const selection = window.getSelection();
    const selectedText = selection.toString();
    
    if (selection.rangeCount > 0) {
      window.savedRange = selection.getRangeAt(0);
    }
    
    setLinkText(selectedText);
    setShowLinkDialog(true);
  };

  const handleInsertLink = () => {
    if (linkUrl.trim()) {
      const text = linkText.trim() || linkUrl;
      
      if (window.savedRange) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(window.savedRange);
        
        if (!window.savedRange.collapsed) {
          window.savedRange.deleteContents();
        }
      }
      
      document.execCommand('insertHTML', false, `<a href="${linkUrl}">${text}</a>`);
      
      contentRef.current?.focus();
      setShowLinkDialog(false);
      setLinkUrl('');
      setLinkText('');
      window.savedRange = null;
    }
  };

  const handleCancelLink = () => {
    setShowLinkDialog(false);
    setLinkUrl('');
    setLinkText('');
  };

  const insertDivider = () => {
    document.execCommand('insertHTML', false, '<hr style="border: none; border-top: 1px solid #e5e7eb; margin: 2rem 0;" /><p><br></p>');
    contentRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const selection = window.getSelection();
      if (selection.rangeCount === 0) return;

      let node = selection.anchorNode;
      let blockquote = null;

      while (node && node !== contentRef.current) {
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName?.toLowerCase() === 'blockquote') {
          blockquote = node;
          break;
        }
        node = node.parentNode;
      }

      if (blockquote) {
        e.preventDefault();
        const p = document.createElement('p');
        p.innerHTML = '<br>';
        blockquote.parentNode.insertBefore(p, blockquote.nextSibling);
        
        const range = document.createRange();
        range.setStart(p, 0);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
        
        updateActiveFormats();
      }
    }
  };

  const handleContentChange = () => {
    if (contentRef.current) {
      setContent(contentRef.current.innerHTML);
    }
    updateActiveFormats();
  };

  const handleDownload = () => {
    downloadMarkdown(title, content);
  };

  return (
    <div className="min-h-screen bg-white">
      <Toolbar
        activeFormats={activeFormats}
        onBold={() => formatText('bold')}
        onItalic={() => formatText('italic')}
        onHeading={toggleHeading}
        onUnorderedList={() => formatText('insertUnorderedList')}
        onOrderedList={() => formatText('insertOrderedList')}
        onBlockquote={toggleBlockquote}
        onLink={insertLink}
        onImage={insertImage}
        onDivider={insertDivider}
        onDownload={handleDownload}
      />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full text-5xl font-bold mb-8 outline-none placeholder-gray-300"
        />
        
        <div
          ref={contentRef}
          contentEditable
          onInput={handleContentChange}
          onKeyDown={handleKeyDown}
          onClick={updateActiveFormats}
          onKeyUp={updateActiveFormats}
          className="min-h-screen text-xl leading-relaxed outline-none prose prose-lg max-w-none"
          style={{
            fontFamily: 'Georgia, serif',
          }}
          data-placeholder="Tell your story..."
        />
      </div>

      <ImageDialog
        isOpen={showImageDialog}
        imageUrl={imageUrl}
        onImageUrlChange={(e) => setImageUrl(e.target.value)}
        onInsert={handleInsertImage}
        onCancel={handleCancelImage}
      />

      <LinkDialog
        isOpen={showLinkDialog}
        linkText={linkText}
        linkUrl={linkUrl}
        onLinkTextChange={(e) => setLinkText(e.target.value)}
        onLinkUrlChange={(e) => setLinkUrl(e.target.value)}
        onInsert={handleInsertLink}
        onCancel={handleCancelLink}
      />
    </div>
  );
};

export default Editor;
