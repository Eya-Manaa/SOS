import React, { useState, useRef } from 'react'
import { SOSIcons } from './SOSIcons'
import './FileUpload.css'

function FileUpload({ onFilesChange, maxFiles = 5, maxSizeMB = 10, acceptedTypes = ['*'] }) {
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    processFiles(droppedFiles)
  }

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files)
    processFiles(selectedFiles)
  }

  const processFiles = async (newFiles) => {
    // Validation
    if (files.length + newFiles.length > maxFiles) {
      alert(`Maximum ${maxFiles} fichiers autorisés`)
      return
    }

    const validFiles = newFiles.filter(file => {
      // Vérifier la taille
      if (file.size > maxSizeMB * 1024 * 1024) {
        alert(`Fichier "${file.name}" trop volumineux (max ${maxSizeMB}MB)`)
        return false
      }
      return true
    })

    if (validFiles.length === 0) return

    setUploading(true)

    try {
      // Simuler l'upload (remplacer par vrai upload API)
      const uploadedFiles = await Promise.all(
        validFiles.map(async (file) => {
          // Créer une URL preview pour les images
          let preview = null
          if (file.type.startsWith('image/')) {
            preview = URL.createObjectURL(file)
          }

          // Simuler upload API
          await new Promise(resolve => setTimeout(resolve, 1000))

          return {
            id: Date.now() + Math.random(),
            name: file.name,
            type: file.type,
            size: file.size,
            preview,
            uploadedAt: new Date().toISOString()
          }
        })
      )

      const updatedFiles = [...files, ...uploadedFiles]
      setFiles(updatedFiles)
      onFilesChange(updatedFiles)
    } catch (error) {
      console.error('Upload error:', error)
      alert('Erreur lors de l\'upload des fichiers')
    } finally {
      setUploading(false)
    }
  }

  const removeFile = (fileId) => {
    const updatedFiles = files.filter(f => f.id !== fileId)
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) return <SOSIcons.Camera size={16} />
    if (type.startsWith('audio/')) return <SOSIcons.Volume size={16} />
    if (type.startsWith('video/')) return <SOSIcons.Video size={16} />
    if (type.includes('pdf')) return <SOSIcons.Document size={16} />
    return <SOSIcons.File size={16} />
  }

  return (
    <div className="file-upload">
      <div 
        className={`upload-zone ${dragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
        
        <div className="upload-content">
          <SOSIcons.Upload size={48} color="#00abec" />
          <h4>Glissez-déposez les fichiers ici</h4>
          <p>ou cliquez pour sélectionner</p>
          <small>
            Max {maxFiles} fichiers • {maxSizeMB}MB par fichier • 
            Images, Audio, Vidéo, PDF
          </small>
        </div>
      </div>

      {uploading && (
        <div className="upload-progress">
          <SOSIcons.Loading size={24} color="#00abec" />
          <span>Upload en cours...</span>
        </div>
      )}

      {files.length > 0 && (
        <div className="files-list">
          <h4>Fichiers attachés ({files.length}/{maxFiles})</h4>
          {files.map(file => (
            <div key={file.id} className="file-item">
              <div className="file-info">
                <div className="file-icon">
                  {file.preview ? (
                    <img src={file.preview} alt="Preview" className="file-preview" />
                  ) : (
                    getFileIcon(file.type)
                  )}
                </div>
                <div className="file-details">
                  <div className="file-name">{file.name}</div>
                  <div className="file-meta">
                    {formatFileSize(file.size)} • {file.type}
                  </div>
                </div>
              </div>
              <button 
                className="remove-file-btn"
                onClick={() => removeFile(file.id)}
                title="Supprimer"
              >
                <SOSIcons.Close size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FileUpload
