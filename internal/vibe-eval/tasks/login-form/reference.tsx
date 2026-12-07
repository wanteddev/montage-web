import {
  Button,
  FlexBox,
  FormControl,
  FormControlField,
  FormControlLabel,
  FormControlNegativeMessage,
  TextField,
  Typography,
} from '@montage-ui/core';
import { useState } from 'react';

import type { FormEvent } from 'react';

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!email.includes('@')) {
      setInvalid(true);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return <Typography variant="headline1">환영합니다, {email}</Typography>;
  }

  return (
    <FlexBox
      as="form"
      flexDirection="column"
      gap="16px"
      sx={{ maxWidth: 360, margin: '48px auto' }}
      onSubmit={handleSubmit}
    >
      <FormControl>
        <FormControlLabel>이메일</FormControlLabel>
        <FormControlField>
          <TextField
            value={email}
            status={invalid ? 'negative' : 'normal'}
            onChange={(event) => {
              setEmail(event.target.value);
              setInvalid(false);
            }}
          />
        </FormControlField>
        {invalid && (
          <FormControlNegativeMessage>
            이메일 형식이 올바르지 않습니다
          </FormControlNegativeMessage>
        )}
      </FormControl>

      <FormControl>
        <FormControlLabel>비밀번호</FormControlLabel>
        <FormControlField>
          <TextField
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormControlField>
      </FormControl>

      <Button type="submit" disabled={!email || !password}>
        로그인
      </Button>
    </FlexBox>
  );
};

export default App;
