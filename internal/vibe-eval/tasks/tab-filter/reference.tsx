import {
  FlexBox,
  Tab,
  TabList,
  TabListItem,
  TabPanel,
  Typography,
} from '@montage-ui/core';

const TODOS = [
  { title: '디자인 리뷰', status: '완료' },
  { title: 'API 연동', status: '진행 중' },
  { title: '테스트 작성', status: '진행 중' },
  { title: '배포 준비', status: '완료' },
  { title: '회고 문서', status: '진행 중' },
];

const FILTERS = ['전체', '진행 중', '완료'];

const App = () => (
  <FlexBox flexDirection="column" sx={{ maxWidth: 480, margin: '48px auto' }}>
    <Tab defaultValue="전체">
      <TabList>
        {FILTERS.map((filter) => (
          <TabListItem key={filter} value={filter}>
            {filter}
          </TabListItem>
        ))}
      </TabList>

      {FILTERS.map((filter) => (
        <TabPanel key={filter} value={filter}>
          <FlexBox as="ul" flexDirection="column" gap="12px">
            {TODOS.filter(
              (todo) => filter === '전체' || todo.status === filter,
            ).map((todo) => (
              <Typography key={todo.title} as="li" variant="body1">
                {todo.title}
              </Typography>
            ))}
          </FlexBox>
        </TabPanel>
      ))}
    </Tab>
  </FlexBox>
);

export default App;
