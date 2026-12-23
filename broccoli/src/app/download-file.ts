export function downloadFile(contents: Blob, fileName: string): void {
  const downloadUrl = URL.createObjectURL(contents);
  const link = document.createElement('a');

  link.href = downloadUrl;
  link.download = fileName;
  link.click();

  URL.revokeObjectURL(downloadUrl);
}
