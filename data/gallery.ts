
export interface GalleryPhoto {
  id: number;
  src: string;
  alt: string;
  category: string;
}

export const gallery: GalleryPhoto[] = [
  {
    id: 1,
    src: "/images/gallery/look-01.jpg",
    alt: "Alessandra apresentando look casual",
    category: "Casual",
  },
  {
    id: 2,
    src: "/images/gallery/look-02.jpg",
    alt: "Alessandra apresentando look elegante",
    category: "Elegante",
  },
  {
    id: 3,
    src: "/images/gallery/look-03.jpg",
    alt: "Alessandra apresentando combinação de moda",
    category: "Fashion",
  },
  {
    id: 4,
    src: "/images/gallery/look-04.jpg",
    alt: "Alessandra em produção de moda",
    category: "Lifestyle",
  },
 
  {
    id: 6,
    src: "/images/gallery/look-06.jpg",
    alt: "Alessandra em produção de moda",
    category: "Lifestyle",
  },
];
