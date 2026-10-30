import * as React from "react"
import { cn } from "@/lib/utils"


function Table({
  className,
  ...props
}) {
  return (
<div
  data-slot="table-container"
  className="relative w-full overflow-x-auto rounded-3xl bg-[#325E6A] p-4 shadow-[-10px_-10px_20px_rgba(255,255,255,0.03),10px_10px_20px_rgba(0,0,0,0.45)]"
>
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-sm text-white rounded-3xl p-5",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({
  className,
  ...props
}) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b border-white/10",
        className
      )}
      {...props}
    />
  )
}

function TableBody({
  className,
  ...props
}) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({
  className,
  ...props
}) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t border-white/10 bg-slate-900 font-medium",
        className
      )}
      {...props}
    />
  )
}

function TableRow({
  className,
  ...props
}) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-white/10 transition-all hover:bg-slate-800/60",
        className
      )}
      {...props}
    />
  )
}

function TableHead({
  className,
  ...props
}) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-12 px-4 text-left font-semibold text-slate-300 whitespace-nowrap",
        className
      )}
      {...props}
    />
  )
}

function TableCell({
  className,
  ...props
}) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-4 text-slate-200 whitespace-nowrap",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-4 text-sm text-slate-400",
        className
      )}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}