export default function imageLoader({ src }: { src: string }) {
  if (/^(?:[a-z]+:)?\/\//i.test(src) || src.startsWith("data:")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
