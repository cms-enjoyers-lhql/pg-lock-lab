export async function openDocumentList(page) {
  const selector=page.locator('#document-list');
  if(!await selector.isVisible())await page.locator('#document-picker').click();
  return selector;
}

export async function selectDocument(page,id) {
  const selector=await openDocumentList(page);
  await selector.locator(`[role="option"][data-value="${id}"]`).click();
}
