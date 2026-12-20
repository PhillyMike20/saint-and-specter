import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

export function ZoomableImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.5}
      maxScale={4}
      wheel={{ step: 0.1 }}
      pinch={{ step: 5 }}
      doubleClick={{ mode: "toggle" }}
    >
      <div className={`h-full w-full ${className}`}>
        <TransformComponent
          wrapperClass="!w-full"
          contentClass="!flex !w-full !items-center !justify-center"
        >
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[75vh] w-full object-contain"
            draggable={false}
          />
        </TransformComponent>
      </div>
    </TransformWrapper>
  );
}
