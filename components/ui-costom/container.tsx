import React, { RefObject } from "react";

interface Props {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ref?: RefObject<null>
}

export default function Container({ children,id, className = "",ref }: Props) {
  return (
    <div
    id={id}
    ref={ref}
      className={`w-full max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
