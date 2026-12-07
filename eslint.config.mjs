import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import ts from "@typescript-eslint/eslint-plugin";
import { defineConfig } from "eslint/config";
import jest from "eslint-plugin-jest";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";

export default defineConfig([
    { ignores: ["**/*.js", "**/*.d.ts", "**/__results__/**"] },
    {
        files: ["**/*.ts"],
        extends: [js.configs.recommended, ts.configs["flat/recommended"]],
        languageOptions: {
            ecmaVersion: 2021,
            globals: globals.node,
            parserOptions: { project: ["./tsconfig.json", "./__tests__/test-tsconfig.json"] }
        },
        plugins: { "@stylistic": stylistic, "unused-imports": unusedImports },
        rules: {
            "max-len": ["warn", 150],
            "no-console": "error",
            "no-multiple-empty-lines": "warn",
            "no-trailing-spaces": "warn",
            "@stylistic/comma-dangle": ["warn", "only-multiline"],
            "@stylistic/indent": ["warn", 4],
            "@stylistic/semi": "warn",
            "@typescript-eslint/explicit-module-boundary-types": "off",
            "@typescript-eslint/no-empty-object-type": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/no-magic-numbers": ["warn", {
                ignore: [-1, 0, 1, 2],
                ignoreDefaultValues: true,
                ignoreReadonlyClassProperties: true
            }],
            "@typescript-eslint/no-require-imports": "off",
            "@typescript-eslint/no-unsafe-function-type": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "@typescript-eslint/no-wrapper-object-types": "off",
            "unused-imports/no-unused-imports": "warn",
            "unused-imports/no-unused-vars": ["warn", { args: "none", caughtErrors: "none" }]
        }
    },
    {
        files: ["**/__tests__/**/*.ts"],
        extends: [jest.configs["flat/recommended"]],
        rules: {
            "@typescript-eslint/no-deprecated": "error",
            "@typescript-eslint/no-magic-numbers": "off",
            "jest/expect-expect": ["warn", { assertFunctionNames: ["expect*", "**.*expect*"] }],
            "jest/no-conditional-expect": "off",
            "jest/no-standalone-expect": "off",
            "jest/no-try-expect": "off",
            "unused-imports/no-unused-vars": "off"
        }
    }
]);
