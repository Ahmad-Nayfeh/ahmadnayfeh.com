import type { ComponentProps } from "react"

/** A table inside a writing: it scrolls sideways in its own box, which the keyboard can reach. */
export function TableScroll(props: ComponentProps<"table">) {
  return (
    <div className="table-scroll" tabIndex={0}>
      <table {...props} />
    </div>
  )
}

/** Markdown needs a header cell in every column; an empty one is not a heading, so it becomes a plain cell. */
export function TableHead(props: ComponentProps<"th">) {
  return props.children ? <th {...props} /> : <td />
}
