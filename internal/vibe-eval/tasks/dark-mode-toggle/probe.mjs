export default async ({ page, expect }) => {
  const toggle = page.getByRole('switch', { name: '다크 모드', exact: true });
  const html = page.locator('html');

  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(page.getByText('현재 테마: 라이트')).toBeVisible();
  await expect(html).not.toHaveAttribute('data-theme', 'dark');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByText('현재 테마: 다크')).toBeVisible();
  // Montage's theme switch is what sets this; recoloring by hand does not.
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await toggle.click();
  await expect(page.getByText('현재 테마: 라이트')).toBeVisible();
  await expect(html).toHaveAttribute('data-theme', 'light');
};
