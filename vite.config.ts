import { defineConfig } from "vite";

export default defineConfig({
  build: {
    manifest: true,
    rollupOptions: {
      //we specify this js file to be the entry point for the build process. By default, Vite looks for an html file and not a css one. I tried a css file as the entry point, but received errors that vite could not find html. Therefore, we use a JS file that imports the CSS as the entry point.
      input: "./mainstyles.js", // Use absolute path
    },
  },
});
