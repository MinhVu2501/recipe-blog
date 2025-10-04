export function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}

export function getTotalPages(itemsCount, pageSize) {
  return Math.max(1, Math.ceil(itemsCount / pageSize))
}

