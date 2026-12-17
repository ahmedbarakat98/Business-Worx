"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const tabsVariants = cva(
  "relative inline-flex items-center justify-center rounded-lg transition-all duration-300 w-full",
  {
    variants: {
      variant: {
        default: "bg-background border border-border",
        ghost: "bg-transparent",
        underline: "bg-transparent border-b border-border rounded-none",
      },
      size: {
        sm: "h-9 p-1",
        default: "h-10 p-1.5",
        lg: "h-12 p-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const tabTriggerVariants = cva(
  "relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 flex-1",
  {
    variants: {
      variant: {
        default:
          "text-[#777777] hover:text-[#1B365D] data-[state=active]:text-white dark:text-slate-300 dark:hover:text-white dark:hover:scale-105 dark:data-[state=active]:text-white dark:data-[state=active]:scale-105 dark:data-[state=active]:font-semibold",
        ghost:
          "text-[#777777] hover:text-[#1B365D] data-[state=active]:text-[#1B365D] data-[state=active]:font-semibold dark:text-slate-300 dark:hover:text-white dark:hover:scale-105 dark:data-[state=active]:text-white dark:data-[state=active]:scale-105 dark:data-[state=active]:font-semibold",
        underline:
          "text-[#777777] hover:text-[#1B365D] data-[state=active]:text-[#1B365D] data-[state=active]:font-semibold rounded-none dark:text-slate-300 dark:hover:text-white dark:hover:scale-105 dark:data-[state=active]:text-white dark:data-[state=active]:scale-105 dark:data-[state=active]:font-semibold",
      },
      size: {
        sm: "px-2.5 py-1 text-xs",
        default: "px-3.5 py-1.5 text-sm",
        lg: "px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface TabItem {
  id: string;
  label?: string;
  icon?: React.ReactNode;
  href: string;
}

export interface TabsProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tabsVariants> {
  items: TabItem[];
  value?: string;
  indicatorColor?: string;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      variant,
      size,
      items,
      value,
      indicatorColor = "#EBF1F6",
      ...props
    },
    ref
  ) => {
    const [activeTabBounds, setActiveTabBounds] = React.useState({
      left: 0,
      width: 0,
    });

    const tabRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);

    const updateTabBounds = React.useCallback(() => {
      const activeIndex = items.findIndex((item) => item.href === value);
      const activeTab = tabRefs.current[activeIndex];

      if (activeTab && activeTab.parentElement) {
        const tabRect = activeTab.getBoundingClientRect();
        const containerRect = activeTab.parentElement.getBoundingClientRect();

        setActiveTabBounds({
          left: tabRect.left - containerRect.left,
          width: tabRect.width,
        });
      } else {
        setActiveTabBounds({ left: 0, width: 0 });
      }
    }, [value, items]);

    React.useEffect(() => {
      updateTabBounds();
      window.addEventListener("resize", updateTabBounds);
      return () => window.removeEventListener("resize", updateTabBounds);
    }, [updateTabBounds]);

    return (
      <div
        ref={ref}
        className={cn(tabsVariants({ variant, size }), className)}
        {...props}
      >
        {/* المؤشر المتحرك */}
        {activeTabBounds.width > 0 && (
          <motion.div
            className={cn(
              "absolute z-10 pointer-events-none",
              variant === "underline"
                ? "bottom-0 h-0.5 rounded-none bg-[#1B365D] dark:bg-white"
                : "top-1 bottom-1 rounded-md"
            )}
            style={
              variant === "underline"
                ? undefined
                : { backgroundColor: indicatorColor }
            }
            initial={false}
            animate={{
              left: activeTabBounds.left,
              width: activeTabBounds.width,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 30,
            }}
          />
        )}

        {/* روابط Next.js */}
        {items.map((item, index) => {
          const isActive = value === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              className={cn(
                tabTriggerVariants({ variant, size }),
                "relative z-20 gap-2"
              )}
              data-state={isActive ? "active" : "inactive"}
            >
              {item.icon && <span className="[&_svg]:size-4">{item.icon}</span>}
              {item.label}
            </Link>
          );
        })}
      </div>
    );
  }
);

Tabs.displayName = "Tabs";

export { Tabs, tabsVariants };