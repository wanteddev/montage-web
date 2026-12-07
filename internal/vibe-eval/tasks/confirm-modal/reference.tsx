import {
  ActionArea,
  ActionAreaButton,
  Button,
  FlexBox,
  Modal,
  ModalContainer,
  ModalContent,
  ModalContentItem,
  ModalHeading,
  Typography,
} from '@montage-ui/core';
import { useState } from 'react';

const App = () => {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <FlexBox justifyContent="center" sx={{ padding: '48px' }}>
      {deleted ? (
        <Typography variant="body1">프로젝트가 삭제되었습니다</Typography>
      ) : (
        <Button color="negative" onClick={() => setOpen(true)}>
          프로젝트 삭제
        </Button>
      )}

      <Modal open={open} onOpenChange={setOpen}>
        <ModalContainer variant="popup">
          <ModalContent>
            <ModalContentItem>
              <ModalHeading>정말 삭제할까요?</ModalHeading>
            </ModalContentItem>
          </ModalContent>

          <ActionArea variant="neutral">
            <ActionAreaButton
              buttonColor="negative"
              onClick={() => {
                setDeleted(true);
                setOpen(false);
              }}
            >
              삭제
            </ActionAreaButton>
            <ActionAreaButton
              variant="alternative"
              onClick={() => setOpen(false)}
            >
              취소
            </ActionAreaButton>
          </ActionArea>
        </ModalContainer>
      </Modal>
    </FlexBox>
  );
};

export default App;
