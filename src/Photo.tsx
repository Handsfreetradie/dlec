// Shows /photos/<name>.jpg. If the file isn't there yet, the plain block behind it shows instead.
export default function Photo({ name, alt = "", eager = false }: { name: string; alt?: string; eager?: boolean }) {
  return (
    <img
      src={`/photos/${name}.jpg`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={(e) => { e.currentTarget.style.display = "none"; }}
    />
  );
}
