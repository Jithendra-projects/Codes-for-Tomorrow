// -------------PHASE - 1 -----------

// import React from "react";
// import { FaFile } from "react-icons/fa";

// const File = ({ file }) => {
//   return (
//     <div className="file">
//       <FaFile /> {file.name}
//     </div>
//   );
// };

// export default File;

// -------------PHASE - 2 -----------
import React from "react";
import { FaFile, FaTrash, FaEdit } from "react-icons/fa";

const File = ({ file, onClick, onDelete, onRename, selectedFile }) => {
  const handleRename = (e) => {
    e.stopPropagation();
    const newName = prompt("Enter new file name:", file.name);
    if (newName) onRename(file.id, newName);
  };

  return (
    <div
      className={`file ${selectedFile?.id === file.id ? "selected" : ""}`}
      onClick={() => onClick(file)}
    >
      <FaFile /> {file.name}
      <span className="file-actions">
        <FaEdit onClick={handleRename} title="Rename" />
        <FaTrash
          onClick={(e) => {
            e.stopPropagation();
            onDelete(file.id);
          }}
          title="Delete"
        />
      </span>
    </div>
  );
};

export default File;
