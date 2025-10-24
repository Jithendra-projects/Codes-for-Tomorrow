//   PHASE ------- 1 ----------------
// import React, { useState } from "react";
// import FileExplorer from "./components/FileExplorer";
// import fileSystemData from "./mockFileSystem";
// import "./styles.css";

// function App() {
//   const [fileSystem, setfileSystem] = useState(fileSystemData);

//   return (
//     <div className="App">
//       <h3> File Explorer </h3>
//       <FileExplorer fileSystem={fileSystem} />
//     </div>
//   );
// }

// export default App;

// ----------------PHASE-2 -------------
import React, { useState } from "react";
import FileExplorer from "./components/FileExplorer";
import fileSystemData from "./mockFileSystem";
import "./styles.css";

function App() {
  const [fileSystem, setFileSystem] = useState(fileSystemData);
  const [selectedFile, setSelectedFile] = useState(null);

  // Helper functions for file operations
  const handleCreateFile = (folderId, fileName) => {
    setFileSystem((prev) => {
      const newTree = JSON.parse(JSON.stringify(prev));
      const folder = findFolderById(newTree, folderId);
      if (!folder.children) folder.children = [];
      folder.children.push({
        id: Date.now(),
        name: fileName,
        type: "file",
      });
      return newTree;
    });
  };

  const handleCreateFolder = (folderId, folderName) => {
    setFileSystem((prev) => {
      const newTree = JSON.parse(JSON.stringify(prev));
      const folder = findFolderById(newTree, folderId);
      if (!folder.children) folder.children = [];
      folder.children.push({
        id: Date.now(),
        name: folderName,
        type: "folder",
        children: [],
      });
      return newTree;
    });
  };

  const handleDelete = (itemId) => {
    setFileSystem((prev) => {
      const newTree = JSON.parse(JSON.stringify(prev));
      return deleteItemById(newTree, itemId);
    });
    if (selectedFile?.id === itemId) setSelectedFile(null);
  };

  const handleRename = (itemId, newName) => {
    setFileSystem((prev) => {
      const newTree = JSON.parse(JSON.stringify(prev));
      const item = findItemById(newTree, itemId);
      if (item) item.name = newName;
      return newTree;
    });
  };

  return (
    <div className="App">
      <h3>VSCode File Explorer</h3>
      <div className="explorer-preview-container">
        <FileExplorer
          fileSystem={fileSystem}
          onFileSelect={setSelectedFile}
          onCreateFile={handleCreateFile}
          onCreateFolder={handleCreateFolder}
          onDelete={handleDelete}
          onRename={handleRename}
        />

        {/* Right Panel */}
        <div className="file-preview">
          {selectedFile ? (
            <>
              <h4>{selectedFile.name}</h4>
              <p>
                Preview content for <strong>{selectedFile.name}</strong>...
              </p>
            </>
          ) : (
            <p>Select a file to preview</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper: Find folder by ID
function findFolderById(tree, id) {
  for (let item of tree) {
    if (item.type === "folder") {
      if (item.id === id) return item;
      if (item.children) {
        const found = findFolderById(item.children, id);
        if (found) return found;
      }
    }
  }
}

// Helper: Delete item by ID
function deleteItemById(tree, id) {
  return tree.filter((item) => {
    if (item.id === id) return false;
    if (item.type === "folder" && item.children) {
      item.children = deleteItemById(item.children, id);
    }
    return true;
  });
}

// Helper: Find any item by ID
function findItemById(tree, id) {
  for (let item of tree) {
    if (item.id === id) return item;
    if (item.type === "folder" && item.children) {
      const found = findItemById(item.children, id);
      if (found) return found;
    }
  }
}

export default App;
