import { createContext, useState } from "react";

export const ThemeContext = createContext({
	theme: "light",
	toggleTheme: () => {},
});

const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState("light");
	return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
};

export default ThemeProvider;
