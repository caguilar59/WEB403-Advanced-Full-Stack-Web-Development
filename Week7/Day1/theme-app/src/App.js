
import React, { useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import theme from "styled-theming";

// Theme colors
export const theme1 = theme("theme", {
  light: "#ffffff",
  dark: "#2d2d2d",
});

export const theme2 = theme("theme", {
  light: "#000000",
  dark: "#ffffff",
});

// Main container
const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  align-items: center;
  justify-content: center;
  font-family: sans-serif;

  background-color: ${theme1};
  color: ${theme2};
`;

// Theme switch
const SwitchTheme = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 50px;
  height: 75px;
  background-color: ${theme1};
  color: ${theme2};
`;

const App = () => {
  // Track the current theme
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <ThemeProvider theme={{ theme: darkTheme ? "dark" : "light" }}>
      <SwitchTheme>
        <h1>Theme App</h1>

        <label>
          <input
            type="checkbox"
            checked={darkTheme}
            onChange={() => setDarkTheme(!darkTheme)}
          />
          Use Dark Theme
        </label>
      </SwitchTheme>

      <Container>
        <h2>Welcome!</h2>
        <h3>Full Stack Web Development</h3>
      </Container>
    </ThemeProvider>
  );
};

export default App;
