import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

// Custom toolbar options for Medium-like experience
const modules = {
  toolbar: [
    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
    [{ 'font': [] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'color': [] }, { 'background': [] }],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'list': 'check' }],
    [{ 'indent': '-1'}, { 'indent': '+1' }],
    [{ 'align': [] }],
    ['blockquote', 'code-block'],
    ['link', 'image', 'video'],
    ['clean'],
    [{ 'script': 'sub'}, { 'script': 'super' }],
    ['divider', 'dropcap'],
  ],
  clipboard: {
    matchVisual: false,
  },
};

// Custom formats
const formats = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike',
  'color', 'background',
  'list', 'bullet', 'check', 'indent',
  'align',
  'blockquote', 'code-block',
  'link', 'image', 'video',
  'script', 'clean',
];

const RichTextEditor = ({ value, onChange, placeholder = "Write your blog content here..." }) => {
  const [editorValue, setEditorValue] = useState(value || '');

  useEffect(() => {
    if (value !== editorValue) {
      setEditorValue(value);
    }
  }, [value]);

  const handleChange = (content) => {
    setEditorValue(content);
    onChange(content);
  };

  return (
    <div className="rich-text-editor">
      <style jsx global>{`
        .rich-text-editor .ql-container {
          min-height: 400px;
          font-size: 18px;
          font-family: 'Inter', 'Helvetica', sans-serif;
        }
        
        .rich-text-editor .ql-editor {
          line-height: 1.8;
        }
        
        .rich-text-editor .ql-editor h1 {
          font-size: 40px;
          font-family: 'Georgia', 'Playfair Display', serif;
          font-weight: bold;
          margin: 1.5em 0 0.5em;
        }
        
        .rich-text-editor .ql-editor h2 {
          font-size: 30px;
          font-family: 'Georgia', 'Playfair Display', serif;
          font-weight: bold;
          margin: 1.5em 0 0.5em;
        }
        
        .rich-text-editor .ql-editor h3 {
          font-size: 24px;
          font-family: 'Georgia', 'Playfair Display', serif;
          font-weight: 600;
        }
        
        .rich-text-editor .ql-editor p {
          margin-bottom: 1.5em;
          font-size: 18px;
          line-height: 1.8;
        }
        
        .rich-text-editor .ql-editor blockquote {
          border-left: 4px solid #3b82f6;
          padding-left: 1.5em;
          margin: 1.5em 0;
          font-style: italic;
          color: #4b5563;
          font-size: 20px;
        }
        
        .rich-text-editor .ql-editor ul, 
        .rich-text-editor .ql-editor ol {
          margin: 1em 0;
          padding-left: 2em;
        }
        
        .rich-text-editor .ql-editor li {
          margin: 0.5em 0;
          font-size: 18px;
        }
        
        .rich-text-editor .ql-editor img {
          max-width: 100%;
          border-radius: 8px;
          margin: 1.5em 0;
        }
        
        .rich-text-editor .ql-editor .dropcap:first-letter {
          font-size: 72px;
          font-weight: bold;
          color: #1f2937;
          float: left;
          margin-right: 12px;
          line-height: 0.8;
        }
        
        .rich-text-editor .ql-editor .highlight-box {
          background-color: #fef3c7;
          padding: 1.5em;
          border-radius: 12px;
          margin: 1.5em 0;
          border-left: 4px solid #f59e0b;
        }
        
        .rich-text-editor .ql-editor .divider {
          text-align: center;
          margin: 2em 0;
          letter-spacing: 4px;
          color: #d1d5db;
        }
        
        .rich-text-editor .ql-toolbar {
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
          background-color: #f9fafb;
          border-color: #e5e7eb;
        }
        
        .rich-text-editor .ql-container {
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
          border-color: #e5e7eb;
          background-color: white;
        }
      `}</style>
      <ReactQuill
        theme="snow"
        value={editorValue}
        onChange={handleChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
      />
    </div>
  );
};

export default RichTextEditor;