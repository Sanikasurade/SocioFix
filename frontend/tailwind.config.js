// /** @type {import('tailwindcss').Config} */
// export default {
//     content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//     darkMode: "class",
//     theme: {
//         extend: {},
//     },
//     plugins: [require("daisyui")],
// };

 /** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          //primary: "#4263eb",
          //secondary: "#63e6be",
        },
        textColor: {
          light: "#000000", // Black text in light mode
          dark: "#ffffff", // White text in dark mode
        },
        container: {
          center: true,
          padding: {
            DEFAULT: "1rem",
            sm: "3rem",
          },
        },
      },
    },
    plugins: [require("daisyui")],
  };
  