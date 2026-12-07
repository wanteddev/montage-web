const TODOS = {
  '디자인 리뷰': '완료',
  'API 연동': '진행 중',
  '테스트 작성': '진행 중',
  '배포 준비': '완료',
  '회고 문서': '진행 중',
};

export default async ({ page, expect }) => {
  const tab = (name) => page.getByRole('tab', { name, exact: true });
  // An inactive panel may stay mounted, so only what is visible counts.
  const visible = (title) =>
    page.getByText(title, { exact: true }).filter({ visible: true });

  const expectShown = async (status) => {
    for (const [title, todoStatus] of Object.entries(TODOS)) {
      await expect(visible(title)).toHaveCount(
        !status || todoStatus === status ? 1 : 0,
      );
    }
  };

  await expect(tab('전체')).toHaveAttribute('aria-selected', 'true');
  await expectShown();

  await tab('완료').click();
  await expect(tab('완료')).toHaveAttribute('aria-selected', 'true');
  await expectShown('완료');

  await tab('진행 중').click();
  await expectShown('진행 중');

  await tab('전체').click();
  await expectShown();
};
