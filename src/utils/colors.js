export const FALLBACK_COLORS = [
  '#2c3e50', '#8e44ad', '#2980b9', '#27ae60', '#d35400',
  '#c0392b', '#16a085', '#2c2c2c', '#34495e', '#7f8c8d'
];

export const getRandomColor = (seed) => {
  if (!seed) return FALLBACK_COLORS[0];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % FALLBACK_COLORS.length;
  return FALLBACK_COLORS[index];
};
