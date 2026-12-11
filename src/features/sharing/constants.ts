/** Every word the share feature shows, in one place. */
export const SHARING_TEXT = {
  share: 'Share',
  shareRecipe: (name: string) => `Share ${name}`,
  sheetTitle: 'Share this recipe',
  shareLink: 'Share link',
  shareLinkHint: 'Send it with WhatsApp, Messages and more',
  showQr: 'Show QR code',
  showQrHint: 'A friend scans it with their phone camera',
  qrTitle: 'Scan to open in Dishy',
  qrLabel: (name: string) => `QR code that opens ${name} in Dishy`,
  done: 'Done',
  close: 'Close',
  linkReady: 'Link ready to share',
  shareFailed: "Couldn't open sharing. Please try again.",
  pendingHint: 'Sign in to open the shared recipe',
} as const;
