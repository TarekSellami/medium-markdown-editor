import React from 'react';

const LinkDialog = ({ isOpen, linkText, linkUrl, onLinkTextChange, onLinkUrlChange, onInsert, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Insert Link</h2>
        <input
          type="text"
          value={linkText}
          onChange={onLinkTextChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              e.stopPropagation();
              onInsert();
            } else if (e.key === 'Escape') {
              e.stopPropagation();
              onCancel();
            }
          }}
          placeholder="Link text (optional)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-3 outline-none focus:border-black"
          autoFocus
        />
        <input
          type="text"
          value={linkUrl}
          onChange={onLinkUrlChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              e.stopPropagation();
              onInsert();
            } else if (e.key === 'Escape') {
              e.stopPropagation();
              onCancel();
            }
          }}
          placeholder="Enter URL"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 outline-none focus:border-black"
        />
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onInsert}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Insert
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinkDialog;
