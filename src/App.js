import { Box, createTheme, Stack, ThemeProvider } from "@mui/material";
import Feed from "./Components/Feed";
import Navbar from "./Components/Navbar";
import Rightbar from "./Components/Rightbar";
import Sidebar from "./Components/Sidebar";

import { useState } from "react";

function App() {
  const [mode, setMode] = useState("light")
  const [menuOpen, setMenuOpen] = useState(false)
  const darkTheme = createTheme({
    palette: {
      mode: mode
    }
  })
  return (
    <ThemeProvider theme={darkTheme} menuOpen={menuOpen}>
      <Box bgcolor={"background.default"} color={"text.primary"}>
        <Navbar setMenuOpen={setMenuOpen} menuOpen={menuOpen} />
        <Stack direction={"row"} spacing={2} justifyContent={"space-between"}>
          <Sidebar setMode={setMode} mode={mode} menuOpen={menuOpen} />
          <Feed />
          <Rightbar />

        </Stack>

      </Box>
    </ThemeProvider>
  );
}

export default App;
