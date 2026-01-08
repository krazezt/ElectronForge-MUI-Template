import {
  Radio,
  FormLabel,
  RadioGroup,
  FormControl,
  FormControlLabel,
} from "@mui/material";
import { useColorScheme } from "@mui/material/styles";

const ThemeControlBox = () => {
  const { mode, setMode } = useColorScheme();

  const handleThemeChange = (newMode: AppTheme) => {
    setMode(newMode);

    // Call the bridge in preload.ts
    if (window.electronAPI) {
      window.electronAPI.setTheme(newMode);
    }
  };

  if (!mode) {
    return null;
  }

  return (
    <FormControl>
      <FormLabel id="theme-control-box" style={{ textAlign: "center" }}>
        Select theme
      </FormLabel>
      <RadioGroup
        aria-labelledby="theme-control-box"
        name="theme-toggle"
        row
        value={mode}
        onChange={(event) => handleThemeChange(event.target.value as AppTheme)}
      >
        <FormControlLabel
          value={AppTheme.SYSTEM}
          control={<Radio />}
          label="System"
        />
        <FormControlLabel
          value={AppTheme.LIGHT}
          control={<Radio />}
          label="Light"
        />
        <FormControlLabel
          value={AppTheme.DARK}
          control={<Radio />}
          label="Dark"
        />
      </RadioGroup>
    </FormControl>
  );
};

export default ThemeControlBox;
