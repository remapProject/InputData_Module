
export function styleFilePdf() {
    return { x: 25, y: 25, size: 12, color: [0, 0, 0] };
}
export function getNameFile() {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    return `reports_${day}${month}${year}.pdf`;
}
