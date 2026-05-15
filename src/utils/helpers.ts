export function copyToClipboard(text: string) {
  if (!text) return;
  navigator.clipboard.writeText(text).catch(() => {
    console.warn('Unable to copy to clipboard');
  });
}
