import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils";

const avatarVariants = cva("relative flex shrink-0 overflow-hidden rounded-full", {
  variants: {
    size: {
      sm: "h-8 w-8 text-xs",
      md: "h-10 w-10 text-sm",
      lg: "h-14 w-14 text-lg",
      xl: "h-20 w-20 text-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof avatarVariants> {}

/**
 * Avatar container component
 *
 * @example
 * ```tsx
 * <Avatar>
 *   <AvatarImage src="/avatar.jpg" alt="User" />
 *   <AvatarFallback>JD</AvatarFallback>
 * </Avatar>
 * ```
 */
const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size, ...props }, ref) => (
    <div ref={ref} className={cn(avatarVariants({ size, className }))} {...props} />
  )
);
Avatar.displayName = "Avatar";

export interface AvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

/** Covers the fallback once loaded. Shows nothing while there is no picture to show. */
const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  ({ className, src, onError, ...props }, ref) => {
    const imageRef = React.useRef<HTMLImageElement>(null);
    const [failedSrc, setFailedSrc] = React.useState<string>();
    React.useImperativeHandle(ref, () => imageRef.current as HTMLImageElement);

    React.useEffect(() => {
      // A server-rendered image can fail before React is listening for errors.
      const image = imageRef.current;
      if (image?.complete && image.naturalWidth === 0) setFailedSrc(src);
    }, [src]);

    if (!src || src === failedSrc) return null;
    return (
      <img
        ref={imageRef}
        src={src}
        className={cn("absolute inset-0 aspect-square h-full w-full object-cover", className)}
        onError={(event) => {
          setFailedSrc(src);
          onError?.(event);
        }}
        {...props}
      />
    );
  }
);
AvatarImage.displayName = "AvatarImage";

export interface AvatarFallbackProps extends React.HTMLAttributes<HTMLDivElement> {}

const AvatarFallback = React.forwardRef<HTMLDivElement, AvatarFallbackProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground font-medium",
        className
      )}
      {...props}
    />
  )
);
AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarImage, AvatarFallback, avatarVariants };
