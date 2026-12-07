import { parseIcon } from './icons';

describe('parseIcon', () => {
  it('splits the synced description into text, keywords and style', () => {
    expect(
      parseIcon({
        name: 'IconTrash',
        description:
          '내용을 삭제할 때 사용합니다.\n키워드: 휴지통, Delete, 삭제, Delete\n속성: Outlined',
      }),
    ).toEqual({
      name: 'IconTrash',
      description: '내용을 삭제할 때 사용합니다.',
      keywords: ['휴지통', 'Delete', '삭제'],
      style: 'Outlined',
    });
  });

  it('keeps an icon that has no description', () => {
    expect(parseIcon({ name: 'IconSymbol', description: '' })).toEqual({
      name: 'IconSymbol',
      keywords: [],
    });
  });
});
