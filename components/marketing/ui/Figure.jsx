// A big figure in the display font. Its "#" is a hairline there, so it is
// drawn in the body font to read as "#1" at a glance.
export default function Figure({ value }) {
  if (!value.startsWith("#")) return value;
  return (
    <>
      <span className="font-sans font-bold leading-[0]">#</span>
      {value.slice(1)}
    </>
  );
}
