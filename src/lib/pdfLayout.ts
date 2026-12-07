export type PdfBounds = {
  pageHeight: number
  top: number
  bottom: number
}

export const LETTER_PDF_BOUNDS: PdfBounds = {
  pageHeight: 792,
  top: 52,
  bottom: 48,
}

/** Move to the next page when the next block would pass the bottom margin. */
export function advancePdfCursor(y: number, needed: number, bounds: PdfBounds = LETTER_PDF_BOUNDS) {
  if (needed <= 0) return { y, newPage: false }
  if (y + needed > bounds.pageHeight - bounds.bottom) {
    return { y: bounds.top, newPage: true }
  }
  return { y, newPage: false }
}
