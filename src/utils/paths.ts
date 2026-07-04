export function withBase(path = ""): string {
  const base = import.meta.env.BASE_URL;

  if (!path || path === "/") {
    return base;
  }

  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}
