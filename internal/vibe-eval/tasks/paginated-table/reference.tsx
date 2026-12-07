import {
  FlexBox,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Typography,
} from '@montage-ui/core';
import { useState } from 'react';

const PAGE_SIZE = 10;
const MEMBERS = Array.from({ length: 23 }, (_, index) => ({
  name: `멤버 ${index + 1}`,
  email: `member${index + 1}@example.com`,
}));

const App = () => {
  const [page, setPage] = useState(1);
  const members = MEMBERS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <FlexBox
      flexDirection="column"
      gap="16px"
      sx={{ maxWidth: 720, margin: '48px auto' }}
    >
      <Typography variant="headline2">전체 {MEMBERS.length}명</Typography>

      <Table
        pagination={
          <Pagination
            page={page}
            totalPages={Math.ceil(MEMBERS.length / PAGE_SIZE)}
            onChange={(next) => setPage(next ?? 1)}
          />
        }
      >
        <TableHead>
          <TableRow>
            <TableHeadCell>이름</TableHeadCell>
            <TableHeadCell>이메일</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {members.map((member) => (
            <TableRow key={member.email}>
              <TableCell>{member.name}</TableCell>
              <TableCell>{member.email}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </FlexBox>
  );
};

export default App;
