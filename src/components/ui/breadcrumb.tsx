import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const Breadcrumb = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { children?: React.ReactNode; className?: string }
>(({ className, children, ...props }, ref) => (
  <nav
    ref={ref}
    aria-label="Breadcrumb"
    className={cn("inline-flex h-10 items-center space-x-1 text-sm", className)}
    {...props}
  >
    <BreadcrumbList>{children}</BreadcrumbList>
  </nav>
))
Breadcrumb.displayName = "Breadcrumb"

const BreadcrumbList = React.forwardRef<
  HTMLOListElement,
  React.HTMLAttributes<HTMLOListElement> & { children?: React.ReactNode }
>(({ className, children, ...props }, ref) => (
  <ol
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center space-x-1 md:space-x-2",
      className
    )}
    {...props}
  >
    {children}
  </ol>
))
BreadcrumbList.displayName = "BreadcrumbList"

const BreadcrumbItem = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    className={cn("inline-flex items-center", className)}
    {...props}
  />
))
BreadcrumbItem.displayName = "BreadcrumbItem"

const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { children?: React.ReactNode; className?: string }
>(
  ({ className, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        "inline-flex items-center text-sm underline-offset-4 hover:underline",
        className
      )}
      {...props}
    >
      {children}
    </a>
  ),
)
BreadcrumbLink.displayName = "BreadcrumbLink"

const BreadcrumbSeparator = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & { children?: React.ReactNode }
>(({ className, children = <ChevronRight className="h-4 w-4" />, ...props }, ref) => (
  <span
    ref={ref}
    role="presentation"
    aria-hidden="true"
    className={cn("[&_[data-icon]]:h-4 [&_[data-icon]]:w-4", className)}
    {...props}
  >
    {children}
  </span>
))
BreadcrumbSeparator.displayName = "BreadcrumbSeparator"

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator }