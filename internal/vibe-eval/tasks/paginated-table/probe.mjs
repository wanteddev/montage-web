export default async ({ page, expect }) => {
  const cell = (text) => page.getByRole('cell', { name: text, exact: true });
  const next = page.getByRole('button', { name: /next|다음/i });
  const previous = page.getByRole('button', { name: /prev|이전/i });
  const expectPage = async (first, last) => {
    await expect(cell(`멤버 ${first}`)).toBeVisible();
    await expect(cell(`멤버 ${last}`)).toBeVisible();
    // Header row plus the members on this page.
    await expect(page.getByRole('row')).toHaveCount(last - first + 2);
  };

  await expect(page.getByText('전체 23명')).toBeVisible();
  await expect(
    page.getByRole('columnheader', { name: '이름', exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('columnheader', { name: '이메일', exact: true }),
  ).toBeVisible();

  await expectPage(1, 10);
  await expect(cell('member1@example.com')).toBeVisible();

  await next.click();
  await expectPage(11, 20);

  await next.click();
  await expectPage(21, 23);
  await expect(cell('member23@example.com')).toBeVisible();

  await previous.click();
  await expectPage(11, 20);
};
