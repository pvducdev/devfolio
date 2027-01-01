"use client";

import { cn } from "cn";
import type { ComponentProps } from "react";
import { Streamdown } from "streamdown";

type ResponseProps = ComponentProps<typeof Streamdown>;

export function Response({ className, ...props }: ResponseProps) {
  return (
    <Streamdown
      className={cn(
        "size-full font-mono [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&>:first-child>[data-streamdown=code-block]]:mt-0 [&>:last-child>[data-streamdown=code-block]]:mb-0",
        className
      )}
      {...props}
    />
  );
}
