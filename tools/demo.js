export default function filterItems(items, pattern) {
  const regex = new RegExp(pattern);
  return items.filter((item) => regex.test(item));
}
