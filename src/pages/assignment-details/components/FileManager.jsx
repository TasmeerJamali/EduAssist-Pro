import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileManager = ({ files, onDownload, onPreview }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const getFileIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf': return 'FileText';
      case 'doc': case'docx': return 'FileText';
      case 'ppt': case'pptx': return 'Presentation';
      case 'xls': case'xlsx': return 'FileSpreadsheet';
      case 'zip': case'rar': return 'Archive';
      case 'jpg': case'jpeg': case'png': case'gif': return 'Image';
      default: return 'File';
    }
  };

  const getFileTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf': return 'text-error bg-error/10';
      case 'doc': case'docx': return 'text-primary bg-primary/10';
      case 'ppt': case'pptx': return 'text-warning bg-warning/10';
      case 'xls': case'xlsx': return 'text-success bg-success/10';
      case 'zip': case'rar': return 'text-secondary bg-secondary/10';
      case 'jpg': case'jpeg': case'png': case'gif': return 'text-accent bg-accent/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const handleFileSelect = (fileId) => {
    setSelectedFiles(prev => 
      prev?.includes(fileId) 
        ? prev?.filter(id => id !== fileId)
        : [...prev, fileId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFiles?.length === files?.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(files?.map(file => file?.id));
    }
  };

  const handleBulkDownload = async () => {
    setIsDownloading(true);
    try {
      const selectedFileObjects = files?.filter(file => selectedFiles?.includes(file?.id));
      if (onDownload) {
        await onDownload(selectedFileObjects);
      }
    } catch (error) {
      console.error('Bulk download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePreview = (file) => {
    if (onPreview) {
      onPreview(file);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="FolderOpen" size={16} className="text-success" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Assignment Files</h3>
            <p className="text-xs text-muted-foreground">{files?.length} files downloaded</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {selectedFiles?.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleBulkDownload}
              loading={isDownloading}
              iconName="Download"
              iconPosition="left"
            >
              Download ({selectedFiles?.length})
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSelectAll}
            iconName={selectedFiles?.length === files?.length ? "Square" : "CheckSquare"}
            iconPosition="left"
          >
            {selectedFiles?.length === files?.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>
      </div>
      {/* File List */}
      <div className="divide-y divide-border">
        {files?.map((file) => (
          <div key={file?.id} className="p-4 hover:bg-muted/30 transition-smooth">
            <div className="flex items-center space-x-4">
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={selectedFiles?.includes(file?.id)}
                onChange={() => handleFileSelect(file?.id)}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />

              {/* File Icon */}
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getFileTypeColor(file?.type)}`}>
                <Icon name={getFileIcon(file?.type)} size={20} />
              </div>

              {/* File Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground truncate">{file?.name}</h4>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${getFileTypeColor(file?.type)}`}>
                    {file?.type?.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{formatFileSize(file?.size)}</span>
                  <span>•</span>
                  <span>Downloaded {file?.downloadedAt}</span>
                  {file?.lastModified && (
                    <>
                      <span>•</span>
                      <span>Modified {file?.lastModified}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handlePreview(file)}
                  iconName="Eye"
                  className="text-muted-foreground hover:text-foreground"
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDownload && onDownload([file])}
                  iconName="Download"
                  className="text-muted-foreground hover:text-foreground"
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ExternalLink"
                  className="text-muted-foreground hover:text-foreground"
                />
              </div>
            </div>

            {/* File Description */}
            {file?.description && (
              <div className="mt-2 ml-14 text-sm text-muted-foreground">
                {file?.description}
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Storage Info */}
      <div className="p-4 bg-muted/30 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="HardDrive" size={16} />
            <span>Storage used: {formatFileSize(files?.reduce((total, file) => total + file?.size, 0))}</span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Shield" size={16} />
            <span>Auto-organized & secured</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileManager;