// import React from "react";
// import Folder from "./Folder";
// import File from "./File";

// const FileExplorer = ({ fileSystem }) => {
//   return (
//     <div className="file-explorer">
//       {fileSystem.map((item) => {
//         item.type === "folder" ? (
//           <Folder key={item.id} folder={item} />
//         ) : (
//           <File key={item.id} file={item} />
//         );
//       })}
//     </div>
//   );
// };

// export default FileExplorer;

import React from "react";
import Folder from "./Folder";
import File from "./File";

const FileExplorer = ({
  fileSystem,
  onFileSelect,
  onCreateFile,
  onCreateFolder,
  onDelete,
  onRename,
  selectedFile,
}) => {
  return (
    <div className="file-explorer">
      {fileSystem.map((item) =>
        item.type === "folder" ? (
          <Folder
            key={item.id}
            folder={item}
            onClick={onFileSelect}
            onCreateFile={onCreateFile}
            onCreateFolder={onCreateFolder}
            onDelete={onDelete}
            onRename={onRename}
            selectedFile={selectedFile}
          />
        ) : (
          <File
            key={item.id}
            file={item}
            onClick={onFileSelect}
            onDelete={onDelete}
            onRename={onRename}
            selectedFile={selectedFile}
          />
        )
      )}
    </div>
  );
};

export default FileExplorer;
