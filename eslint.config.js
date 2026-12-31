import js from "@eslint/js";
import globals from "globals";

export default [
    {
        ignores: ["coverage/**", "dist/**"]
    },
    js.configs.recommended,
    {
        files: ["**/*.js"],

        languageOptions: {
            globals: {
                ...globals.browser
            }
        },

        rules: {
            "no-unused-vars": "error",
            "no-undef": "error",
            "no-console": "warn",
            eqeqeq: "error",
            "prefer-const": "warn"
        }
    }
];
