import React, { useState, useRef } from 'react'

export default function App() {
  const [files, setFiles] = useState([])
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const handleUpload = (e) => {
    const uploaded = Array.from(e.target.files || [])
    const mapped = uploaded.map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: f.size,
      type: f.type || 'Unknown',
      url: URL.createObjectURL(f),
      addedAt: new Date().toISOString(),
    }))
    setFiles((prev) => [...mapped, ...prev])
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleRemove = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8', padding: '24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '16px' }}>
          Data of Time Library
        </h1>

        <p style={{ marginBottom: '10px', color: '#555' }}>
          Upload, search and download your files in this simple online library.
        </p>

        <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: '2fr 1fr' }}>
          <div>
            <input
              ref={inputRef}
              type="file"
              multiple
              onChange={handleUpload}
            />
          </div>

          <div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files..."
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          {filtered.length === 0 && (
            <div style={{ padding: '16px', textAlign: 'center', color: '#555' }}>
              No files yet. Upload to get started.
            </div>
          )}

          {filtered.map((file) => (
            <div
              key={file.id}
              style={{
                padding: '12px',
                background: 'white',
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
              }}
            >
              <div>
                <div style={{ fontWeight: '600' }}>{file.name}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  {(file.size / 1024).toFixed(1)} KB • {file.type || 'Unknown'}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <a href={file.url} download={file.name}>
                  Download
                </a>
                <button onClick={() => handleRemove(file.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}