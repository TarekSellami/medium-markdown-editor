import React from 'react';
import { Download, Bold, Italic, List, ListOrdered, Quote, Heading1, Heading2, Heading3, Link as LinkIcon, Image, Minus } from 'lucide-react';

const Toolbar = ({ 
  activeFormats, 
  onBold, 
  onItalic, 
  onHeading, 
  onUnorderedList, 
  onOrderedList, 
  onBlockquote, 
  onLink, 
  onImage,
  onDivider,
  onDownload 
}) => {
  return (
    <div className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-10">
      <div className="max-w-4xl mx-auto px-6 py-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onBold}
            className={`p-2 rounded transition-colors ${activeFormats.bold ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Bold (Ctrl+B)"
          >
            <Bold className="w-5 h-5" />
          </button>
          <button
            onClick={onItalic}
            className={`p-2 rounded transition-colors ${activeFormats.italic ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Italic (Ctrl+I)"
          >
            <Italic className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          <button
            onClick={() => onHeading(1)}
            className={`p-2 rounded transition-colors ${activeFormats.h1 ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Heading 1"
          >
            <Heading1 className="w-5 h-5" />
          </button>
          <button
            onClick={() => onHeading(2)}
            className={`p-2 rounded transition-colors ${activeFormats.h2 ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Heading 2"
          >
            <Heading2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => onHeading(3)}
            className={`p-2 rounded transition-colors ${activeFormats.h3 ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Heading 3"
          >
            <Heading3 className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          <button
            onClick={onUnorderedList}
            className={`p-2 rounded transition-colors ${activeFormats.insertUnorderedList ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Bullet List"
          >
            <List className="w-5 h-5" />
          </button>
          <button
            onClick={onOrderedList}
            className={`p-2 rounded transition-colors ${activeFormats.insertOrderedList ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Numbered List"
          >
            <ListOrdered className="w-5 h-5" />
          </button>
          <button
            onClick={onBlockquote}
            className={`p-2 rounded transition-colors ${activeFormats.blockquote ? 'bg-gray-800 text-white' : 'hover:bg-gray-100'}`}
            title="Quote"
          >
            <Quote className="w-5 h-5" />
          </button>
          <button
            onClick={onLink}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
            title="Add Link"
          >
            <LinkIcon className="w-5 h-5" />
          </button>
          <button
            onClick={onImage}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
            title="Add Image"
          >
            <Image className="w-5 h-5" />
          </button>
          <button
            onClick={onDivider}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
            title="Add Divider"
          >
            <Minus className="w-5 h-5" />
          </button>
          <div className="flex-1"></div>
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download MD
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
