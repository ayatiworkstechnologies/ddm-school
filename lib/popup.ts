// Cleared by a page refresh, so pop-ups open again then, but not when moving between pages of the site
const shown = new Set<string>();

/** Focuses the pop-up itself, so its first button does not open with a focus outline. */
export function openPopup(dialog: HTMLDialogElement) {
  dialog.showModal();
  dialog.focus();
}

/** Opens a pop-up once per page load, unless another one is open or the visitor is filling in a form. */
export function openOnce(dialog: HTMLDialogElement | null, key: string) {
  if (!dialog || document.querySelector('dialog[open]')) return false;
  if (document.activeElement?.matches('input, select, textarea')) return false;
  if (shown.has(key)) return true;
  shown.add(key);
  openPopup(dialog);
  return true;
}
