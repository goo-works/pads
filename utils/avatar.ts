export const getAvatarUrl = (
  seed: string,
  customSrc?: string | null
): string => {
  if (customSrc) return customSrc;

  const encodedSeed = encodeURIComponent(seed || "guest");

  return `https://api.dicebear.com/11.x/initials/svg?seed=${encodedSeed}&backgroundColor=3d4272`;
};
