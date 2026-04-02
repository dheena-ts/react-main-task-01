import { useTheme } from "./ThemeContext"

export default function Content(){
    const theme =useTheme();
    return <div className="themeDiv">Current Theme by using context: {theme.charAt(0).toUpperCase() + theme.slice(1)}</div>
}