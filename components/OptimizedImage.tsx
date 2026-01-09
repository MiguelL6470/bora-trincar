'use client'

import Image from 'next/image'
import { useState } from 'react'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  priority?: boolean
  loading?: 'lazy' | 'eager'
}

/**
 * Componente de imagem otimizada com fallback
 * Garante que as imagens carreguem mesmo se houver problemas com otimização
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill,
  className = '',
  priority = false,
  loading = 'lazy',
}: OptimizedImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasError, setHasError] = useState(false)

  // Se a imagem falhar, tenta carregar sem otimização
  const handleError = () => {
    if (!hasError) {
      setHasError(true)
      // Tenta sem otimização do Next.js
      setImgSrc(src)
    }
  }

  // Se usar fill, precisa de container relativo
  if (fill) {
    return (
      <Image
        src={imgSrc}
        alt={alt}
        fill
        className={`object-cover ${className}`}
        loading={loading}
        priority={priority}
        onError={handleError}
        unoptimized={hasError}
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    )
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={loading}
      priority={priority}
      onError={handleError}
      unoptimized={hasError}
    />
  )
}

