export function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-KE", {
        maximumFractionDigits: 2,
    });
}