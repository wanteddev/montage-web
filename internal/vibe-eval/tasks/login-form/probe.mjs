export default async ({ page, expect }) => {
  const email = page.getByLabel('이메일', { exact: true });
  const password = page.getByLabel('비밀번호', { exact: true });
  const submit = page.getByRole('button', { name: '로그인', exact: true });

  await expect(submit).toBeDisabled();
  await expect(password).toHaveAttribute('type', 'password');

  await email.fill('montage');
  await expect(submit).toBeDisabled();

  await password.fill('secret');
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(page.getByText('이메일 형식이 올바르지 않습니다')).toBeVisible();
  await expect(email).toBeVisible();

  await email.fill('montage@example.com');
  await submit.click();
  await expect(page.getByText('환영합니다, montage@example.com')).toBeVisible();
  await expect(submit).toHaveCount(0);
};
