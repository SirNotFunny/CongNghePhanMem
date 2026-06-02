export function formatVND(amount: number): string {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    return `${millions.toFixed(1).replace('.0', '')} triệu`;
  }
  return `${(amount / 1000).toFixed(0)}k`;
}

export function formatFullVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}
