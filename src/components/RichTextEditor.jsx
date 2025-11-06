import React, { useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { cn } from '@/lib/utils';

const RichTextEditor = ({ value, onChange, className, placeholder = 'محتوای مطلب را وارد کنید...' }) => {
  const quillRef = useRef(null);

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'script': 'sub'}, { 'script': 'super' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'direction': 'rtl' }],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      ['link', 'image'],
      ['clean']
    ],
  };

  const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet',
    'script',
    'indent',
    'direction',
    'color', 'background',
    'align',
    'link', 'image'
  ];

  return (
    <div className={cn("rich-text-editor", className)}>
      <style>{`
        .rich-text-editor .ql-container {
          font-family: inherit;
          font-size: 14px;
          direction: rtl;
          background-color: #121212;
          color: #E0E0E0;
        }
        .rich-text-editor .ql-editor {
          min-height: 200px;
          direction: rtl;
          color: #E0E0E0;
        }
        .rich-text-editor .ql-editor.ql-blank::before {
          color: #888888;
          font-style: normal;
        }
        .rich-text-editor .ql-toolbar {
          background-color: #1E1E1E;
          border: 1px solid #444444;
          border-radius: 6px 6px 0 0;
          padding: 8px;
        }
        .rich-text-editor .ql-container {
          border: 1px solid #444444;
          border-top: none;
          border-radius: 0 0 6px 6px;
        }
        .rich-text-editor .ql-stroke {
          stroke: #E0E0E0;
        }
        .rich-text-editor .ql-fill {
          fill: #E0E0E0;
        }
        .rich-text-editor .ql-picker-label {
          color: #E0E0E0;
        }
        .rich-text-editor .ql-picker-options {
          background-color: #1E1E1E;
          border: 1px solid #444444;
          color: #E0E0E0;
        }
        .rich-text-editor .ql-picker-item:hover {
          background-color: #444444;
        }
        .rich-text-editor .ql-toolbar button:hover,
        .rich-text-editor .ql-toolbar button:focus,
        .rich-text-editor .ql-toolbar button.ql-active {
          color: #03DAC6;
        }
        .rich-text-editor .ql-toolbar button:hover .ql-stroke,
        .rich-text-editor .ql-toolbar button.ql-active .ql-stroke {
          stroke: #03DAC6;
        }
        .rich-text-editor .ql-toolbar button:hover .ql-fill,
        .rich-text-editor .ql-toolbar button.ql-active .ql-fill {
          fill: #03DAC6;
        }
      `}</style>
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
      />
    </div>
  );
};

export default RichTextEditor;

