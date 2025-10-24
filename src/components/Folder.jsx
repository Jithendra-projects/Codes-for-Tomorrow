import React, { useState } from "react";
import File from "./File";
import {
  FaFolder,
  FaFolderOpen,
  FaTrash,
  FaEdit,
  FaFile,
  FaFolderPlus,
} from "react-icons/fa";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";

const Folder = ({
  folder,
  onClick,
  onCreateFile,
  onCreateFolder,
  onDelete,
  onRename,
  selectedFile,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCreateFile = (e) => {
    e.stopPropagation();
    const name = prompt("Enter new file name:");
    if (name) onCreateFile(folder.id, name);
    setIsOpen(true);
  };

  const handleCreateFolder = (e) => {
    e.stopPropagation();
    const name = prompt("Enter new folder name:");
    if (name) onCreateFolder(folder.id, name);
    setIsOpen(true);
  };

  const handleRename = (e) => {
    e.stopPropagation();
    const name = prompt("Enter new folder name:", folder.name);
    if (name) onRename(folder.id, name);
  };

  return (
    <div className="folder">
      <div
        className={`folder-name ${
          selectedFile?.id === folder.id ? "selected" : ""
        }`}
        onClick={() => {
          setIsOpen(!isOpen);
          onClick(folder);
        }}
      >
        {folder.children && folder.children.length > 0 ? (
          isOpen ? (
            <MdKeyboardArrowDown className="chevron" />
          ) : (
            <MdKeyboardArrowRight className="chevron" />
          )
        ) : (
          <span className="chevron-placeholder" />
        )}
        {isOpen ? <FaFolderOpen /> : <FaFolder />} {folder.name}
        <span className="folder-actions">
          <FaFile title="New File" onClick={handleCreateFile} />
          <FaFolderPlus title="New Folder" onClick={handleCreateFolder} />
          <FaEdit title="Rename" onClick={handleRename} />
          <FaTrash
            title="Delete"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(folder.id);
            }}
          />
        </span>
      </div>

      {isOpen && folder.children && (
        <div className="folder-contents">
          {folder.children.map((item) =>
            item.type === "folder" ? (
              <Folder
                key={item.id}
                folder={item}
                onClick={onClick}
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
                onClick={onClick}
                onDelete={onDelete}
                onRename={onRename}
                selectedFile={selectedFile}
              />
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Folder;
