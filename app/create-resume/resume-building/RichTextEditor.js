


// "use client";

// import dynamic from "next/dynamic";
// import { useState, useEffect } from "react";
// import "react-quill-new/dist/quill.snow.css";
// import { Buttonborder } from "../../components/Button";
// import "./RichTextEditor.css";

// const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

// const RichTextEditor = ({
//   value = "",
//   onChange,
//   placeholder,
//   maxLength,          // 🟢 Optional — if undefined, no limit applied
//   showCharCount = false // 🟢 Optional — default false
// }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [tempValue, setTempValue] = useState(value || "");
//   const [charCount, setCharCount] = useState(0);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const decodeHTML = (str) => {
//       const parser = new DOMParser();
//       const decoded = parser.parseFromString(str, "text/html").body.textContent;
//       return decoded || "";
//     };
//     const decodedValue = decodeHTML(value || "");
//     setTempValue(decodedValue);
//     setCharCount(decodedValue.length);
//   }, [value]);

//   const modules = {
//     toolbar: [
//       ["bold", "italic", "underline", "strike"],
//       ["link"],
//       [{ align: "" }, { align: "center" }, { align: "right" }, { align: "justify" }],
//       ["clean"],
//     ],
//   };

//   const formats = ["bold", "italic", "underline", "strike", "link", "align"];

//   const handleQuillChange = (content, delta, source, editor) => {
//     const plainText = editor.getText().trim();
//     const length = plainText.length;

//     // 🟢 Apply limit only if maxLength is defined
//     if (maxLength && length > maxLength) {
//       setError(`Maximum ${maxLength} characters allowed`);
//       return;
//     } else {
//       setError("");
//     }

//     setTempValue(content);
//     setCharCount(length);
//   };

//   const handleSave = () => {
//     const plainText = tempValue.replace(/<[^>]+>/g, "").trim();
//     if (plainText.length === 0) {
//       setError("Description cannot be empty");
//       return;
//     }
//     onChange(tempValue);
//     setIsEditing(false);
//   };

//   const handleCancel = () => {
//     setTempValue(value || "");
//     setError("");
//     setIsEditing(false);
//   };

//   if (!isEditing) {
//     return (
//       <div
//         className="cursor-pointer border border-dashed border-gray-600 rounded-lg min-h-[100px] p-3 hover:border-gray-400 transition-colors duration-200 w-full"
//         onClick={() => setIsEditing(true)}
//       >
//         {value ? (
//           <div
//             className="text-white text-sm prose prose-invert max-w-none"
//             dangerouslySetInnerHTML={{ __html: value }}
//           />
//         ) : (
//           <p className="text-gray-300 text-sm">{placeholder}</p>
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="border border-gray-600 rounded-lg p-3 w-full bg-gray-900/50">
//       <div className="custom-quill-container w-full">
//         <ReactQuill
//           theme="snow"
//           value={tempValue}
//           onChange={handleQuillChange}
//           placeholder={placeholder}
//           modules={modules}
//           formats={formats}
//           className="custom-quill bg-transparent text-white rounded-lg w-full"
//         />
//       </div>

//       {/* 🟢 Show only if showCharCount is true and maxLength exists */}
//       {showCharCount && maxLength && (
//         <div className="flex justify-between items-center mt-2">
//           <p className="text-gray-400 text-xs">
//             {charCount}/{maxLength} characters
//           </p>
//           {error && <p className="text-red-500 text-xs">{error}</p>}
//         </div>
//       )}

//       <div className="flex justify-end gap-2 mt-3">
//         <Buttonborder classNameborder="!bg-transparent border" onClick={handleCancel} name="Cancel" />
//         <Buttonborder onClick={handleSave} name="Save" />
//       </div>
//     </div>
//   );
// };

// export default RichTextEditor;



// "use client";

// import dynamic from "next/dynamic";
// import { useState, useEffect } from "react";
// import "react-quill-new/dist/quill.snow.css";
// import { Buttonborder } from "../../components/Button";
// import "./RichTextEditor.css";

// const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

// const RichTextEditor = ({
//   value = "",
//   onChange,
//   placeholder,
//   maxLength, // ✅ Optional limit
//   showCharCount = false, // ✅ Optional display
// }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [tempValue, setTempValue] = useState(value || "");
//   const [charCount, setCharCount] = useState(0);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const decodeHTML = (str) => {
//       const parser = new DOMParser();
//       const decoded = parser.parseFromString(str, "text/html").body.textContent;
//       return decoded || "";
//     };
//     const decodedValue = decodeHTML(value || "");
//     setTempValue(decodedValue);
//     setCharCount(decodedValue.length);
//   }, [value]);

//   const modules = {
//     toolbar: [
//       ["bold", "italic", "underline", "strike"],
//       ["link"],
//       [{ align: "" }, { align: "center" }, { align: "right" }, { align: "justify" }],
//       ["clean"],
//     ],
//   };

//   const formats = ["bold", "italic", "underline", "strike", "link", "align"];

//   const handleQuillChange = (content, delta, source, editor) => {
//     const plainText = editor.getText().trim();
//     const length = plainText.length;

//     // ✅ Strict limit enforcement — prevents extra characters
//     if (maxLength && length > maxLength) {
//       setError(`Maximum ${maxLength} characters allowed`);
      
//       // 🚫 Remove extra characters from content
//       const truncatedText = plainText.slice(0, maxLength);
//       const tempDiv = document.createElement("div");
//       tempDiv.innerText = truncatedText;
//       const truncatedHtml = tempDiv.innerHTML;
      
//       editor.root.innerHTML = truncatedHtml; // forcibly truncate in editor
//       setTempValue(truncatedHtml);
//       setCharCount(maxLength);
//       return;
//     }

//     setError("");
//     setTempValue(content);
//     setCharCount(length);
//   };

//   const handleSave = () => {
//     const plainText = tempValue.replace(/<[^>]+>/g, "").trim();
//     if (plainText.length === 0) {
//       setError("Description cannot be empty");
//       return;
//     }
//     onChange(tempValue);
//     setIsEditing(false);
//   };

//   const handleCancel = () => {
//     setTempValue(value || "");
//     setError("");
//     setIsEditing(false);
//   };

//   if (!isEditing) {
//     return (
//       <div
//         className="cursor-pointer border border-dashed border-gray-600 rounded-lg min-h-[100px] p-3 hover:border-gray-400 transition-colors duration-200 w-full"
//         onClick={() => setIsEditing(true)}
//       >
//         {value ? (
//           <div
//             className="text-white text-sm prose prose-invert max-w-none"
//             dangerouslySetInnerHTML={{ __html: value }}
//           />
//         ) : (
//           <p className="text-gray-300 text-sm">{placeholder}</p>
//         )}
//       </div>
//     );
//   }

//   return (
//     <div className="border border-gray-600 rounded-lg p-3 w-full bg-gray-900/50">
//       <div className="custom-quill-container w-full">
//         <ReactQuill
//           theme="snow"
//           value={tempValue}
//           onChange={handleQuillChange}
//           placeholder={placeholder}
//           modules={modules}
//           formats={formats}
//           className="custom-quill bg-transparent text-white rounded-lg w-full"
//         />
//       </div>

//       {showCharCount && maxLength && (
//         <div className="flex justify-between items-center mt-2">
//           <p className="text-gray-400 text-xs">
//             {charCount}/{maxLength} characters
//           </p>
//           {error && <p className="text-red-500 text-xs">{error}</p>}
//         </div>
//       )}

//       <div className="flex justify-end gap-2 mt-3">
//         <Buttonborder
//           classNameborder="!bg-transparent border"
//           onClick={handleCancel}
//           name="Cancel"
//         />
//         <Buttonborder onClick={handleSave} name="Save" />
//       </div>
//     </div>
//   );
// };

// export default RichTextEditor;




"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";
import "react-quill-new/dist/quill.snow.css";
import { Buttonborder } from "../../components/Button";
import "./RichTextEditor.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const RichTextEditor = ({
  value = "",
  onChange,
  placeholder,
  maxLength = 500,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value || "");
  const [charCount, setCharCount] = useState(0);
  const [error, setError] = useState("");
  const quillRef = useRef(null);

  useEffect(() => {
    const parser = new DOMParser();
    const decoded = parser.parseFromString(value || "", "text/html").body
      .textContent;
    setTempValue(value);
    setCharCount(decoded?.length || 0);
  }, [value]);

  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      ["link"],
      [{ align: [] }],
      ["clean"],
    ],
  };

  const formats = ["bold", "italic", "underline", "strike", "link", "align"];

  const handleQuillChange = (content, delta, source, editor) => {
    const plainText = editor.getText().replace(/\n/g, "").trim();
    const length = plainText.length;

    if (length > maxLength) {
      const quill = quillRef.current?.getEditor();

      // ✅ Find current cursor position
      const range = quill.getSelection(true);

      // ✅ Revert latest delta (stop extra char even if typed in middle)
      quill.deleteText(range.index - (length - maxLength), length - maxLength);

      setError(`Maximum ${maxLength} characters allowed`);
      setCharCount(maxLength);
      return;
    }

    setError("");
    setTempValue(content);
    setCharCount(length);
  };

  const handleKeyDown = (e) => {
    if (charCount >= maxLength && e.key.length === 1 && !e.metaKey) {
      e.preventDefault();
      setError(`Maximum ${maxLength} characters allowed`);
    }
  };

  const handlePaste = (e) => {
    const paste = (e.clipboardData || window.clipboardData).getData("text");
    const newLength = charCount + paste.length;
    if (newLength > maxLength) {
      e.preventDefault();
      setError(`Maximum ${maxLength} characters allowed`);
    }
  };

  const handleSave = () => {
    const plainText = tempValue.replace(/<[^>]+>/g, "").trim();
    if (plainText.length === 0) {
      setError("Description cannot be empty");
      return;
    }
    onChange(tempValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value || "");
    setError("");
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div
        className="cursor-pointer border border-dashed border-gray-600 rounded-lg min-h-[100px] p-3 hover:border-gray-400 transition-colors duration-200 w-full"
        onClick={() => setIsEditing(true)}
      >
        {value ? (
          <div
            className="text-white text-sm prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: value }}
          />
        ) : (
          <p className="text-gray-400 text-sm">{placeholder}</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`border rounded-lg p-3 w-full bg-gray-900/50 ${
        error ? "border-red-500" : "border-gray-600"
      }`}
    >
      <div className="custom-quill-container w-full">
        <ReactQuill
          ref={quillRef}
          theme="snow"
          value={tempValue}
          onChange={handleQuillChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={placeholder}
          modules={modules}
          formats={formats}
          className="custom-quill bg-transparent text-white rounded-lg w-full"
        />
      </div>

      <div className="flex justify-between items-center mt-2">
        <p
          className={`text-xs ${
            charCount >= maxLength ? "text-red-500" : "text-gray-400"
          }`}
        >
          {charCount}/{maxLength} characters
        </p>
        {error && <p className="text-red-500 text-xs">{error}</p>}
      </div>

      <div className="flex justify-end gap-2 mt-3">
        <Buttonborder
          classNameborder="!bg-transparent border"
          onClick={handleCancel}
          name="Cancel"
        />
        <Buttonborder onClick={handleSave} name="Save" />
      </div>
    </div>
  );
};

export default RichTextEditor;
