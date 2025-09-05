import { useEffect, useState } from "react";


function useDarkMode() {
    const result = localStorage.getItem("darkMode") === "true";

    const [isDarkMode,setIsDarkMode] = useState(result);

    

    useEffect(() => {
        localStorage.setItem("darkMode",isDarkMode);
        document.body.classList.toggle("dark",isDarkMode);
    },[isDarkMode]);
    return [isDarkMode,setIsDarkMode];
}

export default useDarkMode;