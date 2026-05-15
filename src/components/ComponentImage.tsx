import { useState } from 'react'

type Props = {
  src?: string
  alt: string
  icon: string
}

export function ComponentImage({ src, alt, icon }: Props) {
  const [failed, setFailed] = useState(false)
  const showPhoto = src && !failed

  return (
    <div className="component-image">
      {showPhoto ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="component-image-fallback" aria-hidden>
          <span className="component-image-icon">{icon}</span>
          <span className="component-image-placeholder">Photo: public/how-it-works/</span>
        </div>
      )}
    </div>
  )
}
