"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * next/link that loads the next page only when someone is about to open it (hover, touch or keyboard focus).
 * The default loads every link in view, which was about 70 downloads on the home page alone.
 */
export default function SmartLink({ onPointerEnter, onFocus, ...props }: ComponentProps<typeof Link>) {
  const [near, setNear] = useState(false);
  return (
    <Link
      {...props}
      prefetch={near ? null : false}
      onPointerEnter={(e) => {
        setNear(true);
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        setNear(true);
        onFocus?.(e);
      }}
    />
  );
}
