// showing price with ₹ sign in indian number format
export function formatPrice(price) {
  return '₹' + Math.round(price).toLocaleString('en-IN');
}

export function getCategoryName(slug) {
  if (!slug) return '';

  return slug
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}
