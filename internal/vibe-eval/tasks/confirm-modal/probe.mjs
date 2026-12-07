export default async ({ page, expect }) => {
  const open = page.getByRole('button', { name: '프로젝트 삭제', exact: true });
  const dialog = page.getByRole('dialog');

  await expect(dialog).toHaveCount(0);
  await open.click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('정말 삭제할까요?')).toBeVisible();

  await dialog.getByRole('button', { name: '취소', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(open).toBeVisible();
  await expect(page.getByText('프로젝트가 삭제되었습니다')).toHaveCount(0);

  await open.click();
  await dialog.getByRole('button', { name: '삭제', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText('프로젝트가 삭제되었습니다')).toBeVisible();
  await expect(open).toHaveCount(0);
};
