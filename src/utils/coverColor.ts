// Color propio por proyecto/artículo: la misma clave (slug) siempre da el
// mismo color, así un proyecto y su artículo comparten color.
const palette = [
  "#10b981", // verde
  "#eab308", // amarillo
  "#3b82f6", // azul
  "#f97316", // naranja
  "#a855f7", // violeta
  "#ec4899", // rosa
  "#06b6d4", // celeste
  "#ef4444", // rojo
];

export const coverColor = (key: string) => {
  const hash = [...key].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 2);
  return palette[hash % palette.length];
};
