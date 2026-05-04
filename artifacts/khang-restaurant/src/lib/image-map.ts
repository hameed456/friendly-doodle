export const getFallbackImage = (categoryId?: number, productId?: number) => {
  const id = productId || Math.floor(Math.random() * 100);
  const index = (id % 4) + 1;
  const isDimsum = categoryId === 1 || categoryId === 2;
  return isDimsum ? `/images/dimsum_${index}.jpg` : `/images/noodles_${index}.jpg`;
};
