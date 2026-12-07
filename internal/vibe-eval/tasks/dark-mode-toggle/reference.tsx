import {
  FlexBox,
  FormControl,
  FormControlField,
  FormControlLabel,
  Switch,
  Typography,
  useThemeControl,
} from '@montage-ui/core';

const App = () => {
  const { theme, setTheme } = useThemeControl();

  return (
    <FlexBox flexDirection="column" gap="16px" sx={{ padding: '48px' }}>
      <FormControl>
        <FormControlLabel>다크 모드</FormControlLabel>
        <FormControlField>
          <Switch
            checked={theme === 'dark'}
            onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
          />
        </FormControlField>
      </FormControl>

      <Typography variant="body1">
        현재 테마: {theme === 'dark' ? '다크' : '라이트'}
      </Typography>
    </FlexBox>
  );
};

export default App;
