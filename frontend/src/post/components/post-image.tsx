import Image from 'next/image';

import type { PostImageSource } from '../model/post-image';

interface PostImageProps {
  image: PostImageSource;
  alt: string;
  title?: string;
}

export default function PostImage({ image, alt, title }: PostImageProps) {
  const maxDisplayWidth = Math.min(image.width, 720);

  return (
    <Image
      src={image.src}
      alt={alt}
      title={title}
      width={image.width}
      height={image.height}
      sizes={`(max-width: ${maxDisplayWidth + 48}px) calc(100vw - 48px), ${maxDisplayWidth}px`}
      className="post-image"
    />
  );
}
