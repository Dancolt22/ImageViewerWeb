import { useState } from "react"
import { Routes, Route, Link } from "react-router-dom"

/* ---------- Local Files Page ---------- */
function LocalFiles() {
  const [images, setImages] = useState([])

  const handleFiles = (e) => {
    const files = Array.from(e.target.files)
    const readers = files.map(file => {
      return new Promise(resolve => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.readAsDataURL(file)
      })
    })

    Promise.all(readers).then(results => {
      setImages(results)
    })
  }

  return (
    <>
      <label className="upload-box">
        Select images from your computer
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          hidden
        />
      </label>

      <Gallery images={images} />
    </>
  )
}

/* ---------- External Links Page ---------- */
function ExternalLinks() {
  const [url, setUrl] = useState("")

  const downloadImage = async () => {
    if (!url) return

    try {
      const res = await fetch(url)
      const blob = await res.blob()
      const objectUrl = URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.href = objectUrl
      link.download = "downloaded-image"
      document.body.appendChild(link)
      link.click()

      document.body.removeChild(link)
      URL.revokeObjectURL(objectUrl)
      setUrl("")
    } catch {
      alert("Unable to download image. Check the link.")
    }
  }

  return (
    <div className="link-box">
      <input
        placeholder="Paste image URL (jpg, png, webp)"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />
      <button onClick={downloadImage}>
        Download Image
      </button>
    </div>
  )
}

/* ---------- Gallery ---------- */
function Gallery({ images }) {
  if (!images.length) return null

  return (
    <div className="grid">
      {images.map((src, i) => (
        <div className="image-card" key={i}>
          <img src={src} alt="Selected" />
        </div>
      ))}
    </div>
  )
}

/* ---------- App ---------- */
export default function App() {
  return (
    <div className="app">
      <h1>Image Vault</h1>
      <p className="subtitle">
        Pick local images or download from the web — clean and simple
      </p>

      <nav>
        <Link to="/">Local Files</Link>
        <Link to="/links">External Links</Link>
      </nav>

      <Routes>
        <Route path="/" element={<LocalFiles />} />
        <Route path="/links" element={<ExternalLinks />} />
      </Routes>
    </div>
  )
}
