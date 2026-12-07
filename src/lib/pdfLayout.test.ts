import test from 'node:test'
import assert from 'node:assert/strict'
import { advancePdfCursor, LETTER_PDF_BOUNDS } from './pdfLayout.ts'

test('a long site-prep note keeps the permits disclaimer on the page', () => {
  const bounds = LETTER_PDF_BOUNDS
  let y = 376
  let page = 1
  const placed: Array<{ page: number; y: number }> = []

  const place = (needed: number) => {
    const next = advancePdfCursor(y, needed, bounds)
    if (next.newPage) {
      page += 1
      y = next.y
    }
    placed.push({ page, y })
    y += needed
  }

  // Nine kitchen answers, six short site answers, then a wrapped ~450-character items note.
  for (let i = 0; i < 15; i += 1) place(18)
  for (let i = 0; i < 5; i += 1) place(18)
  y += 8

  const heading = advancePdfCursor(y, 36, bounds)
  if (heading.newPage) {
    page += 1
    y = heading.y
  }
  const headingY = y
  y += 20

  const noteYs: number[] = []
  for (let i = 0; i < 6; i += 1) {
    const next = advancePdfCursor(y, 16, bounds)
    if (next.newPage) {
      page += 1
      y = next.y
    }
    noteYs.push(y)
    y += 16
  }

  const limit = bounds.pageHeight - bounds.bottom
  assert.ok(page >= 2)
  assert.ok(headingY >= bounds.top && headingY <= limit)
  for (const noteY of noteYs) {
    assert.ok(noteY >= bounds.top && noteY <= limit)
  }
  for (const item of placed) {
    assert.ok(item.y >= bounds.top && item.y <= limit)
  }
})

test('short content stays on the first page', () => {
  let y = 376
  let pages = 1
  for (let i = 0; i < 4; i += 1) {
    const next = advancePdfCursor(y, 18)
    if (next.newPage) pages += 1
    y = next.y + 18
  }
  assert.equal(pages, 1)
  assert.ok(y < LETTER_PDF_BOUNDS.pageHeight - LETTER_PDF_BOUNDS.bottom)
})
