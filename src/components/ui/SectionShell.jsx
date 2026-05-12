/**
 * Shared max-width container for marketing sections.
 * Use inside a <section> with background/padding, or pass as="section" with className.
 */
export default function SectionShell({
  as: Tag = "div",
  children,
  className = "",
  innerClassName = "",
  ...rest
}) {
  return (
    <Tag className={className} {...rest}>
      <div
        className={`mx-auto max-w-[1200px] px-4 sm:px-5 lg:px-0 ${innerClassName}`.trim()}
      >
        {children}
      </div>
    </Tag>
  );
}
