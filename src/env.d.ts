/// <reference types="vite/client" />

interface Picture {
  /** srcset per format, e.g. { webp: 'a.webp 480w, b.webp 960w' } */
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

declare module '*&as=picture' {
  const picture: Picture
  export default picture
}

declare module '*&format=webp' {
  const src: string
  export default src
}
