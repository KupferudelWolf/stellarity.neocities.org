import css from '@eslint/css';
import js from '@eslint/js';
import html from '@html-eslint/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import eslintPluginBetterTailwindcss from 'eslint-plugin-better-tailwindcss';
import importPlugin from 'eslint-plugin-import';
import eslintPluginJsonc from 'eslint-plugin-jsonc';
import globals from 'globals';
import { tailwind4 } from 'tailwind-csstree';
import tseslint from 'typescript-eslint';

/**
 * TS 7 lacks an API for tseslint until TS 7.1.
 * Thus, TS 6 has been added concurrently.
 * Be sure to remove this when TS and tseslint update.
 */

export default [
    {
        ignores: [
            'build/**',
            'dist/**',
            'out/**',
        ],
    },

    {
        files: [
            '*.config.{js,ts}',
            '**/*.{js,jsx,ts,tsx}',
        ],

        ...js.configs.recommended,
        ...tseslint.config.recommended,
        ...eslintPluginBetterTailwindcss.configs.recommended,
        ...stylistic.configs.customize( {
            indent: 4,
            semi: true,
            severity: 'warn',
        } ),

        languageOptions: {
            parser: tseslint.parser,
            ecmaVersion: 2020,
            globals: globals.browser,
        },

        plugins: {
            '@stylistic': stylistic,
            'import': importPlugin,
            'better-tailwindcss': eslintPluginBetterTailwindcss,
            ...eslintPluginBetterTailwindcss.configs.recommended.plugins,
        },

        settings: {
            'better-tailwindcss': {
                entryPoint: 'src/styles/globals.css',
            },
        },

        rules: {
            ...eslintPluginBetterTailwindcss.configs.recommended.rules,
            ...tseslint.configs.strictTypeChecked.rules,
            ...stylistic.configs.customize( {
                indent: 4,
                semi: true,
                severity: 'warn',
            } ).rules,

            'no-case-declarations': [ 'off' ],

            'better-tailwindcss/enforce-consistent-line-wrapping': [ 'warn', {
                indent: 4,
            } ],

            'import/consistent-type-specifier-style': [
                'warn',
                'prefer-top-level',
                // 'prefer-top-level-if-only-type-imports',
            ],
            'import/newline-after-import': [ 'warn' ],
            'import/no-duplicates': [ 'warn' ],
            'import/order': [ 'warn', {
                'groups': [
                    'builtin',
                    'type',
                    'external',
                    'internal',
                    [ 'parent', 'sibling', 'index' ],
                ],
                'pathGroups': [
                    {
                        pattern: '**/*.+(css|gif|jpeg|jpg|json|png|svg|webm|webp)',
                        group: 'builtin',
                        position: 'before',
                    },
                    {
                        pattern: '@/**',
                        group: 'internal',
                        position: 'after',
                    },
                ],
                'pathGroupsExcludedImportTypes': [ 'builtin', 'type' ],
                'alphabetize': {
                    order: 'asc',
                    caseInsensitive: true,
                },
                'newlines-between': 'never',
            } ],
            '@stylistic/arrow-parens': [ 'warn', 'always' ],
            '@stylistic/arrow-spacing': [ 'warn', {
                before: true,
                after: true,
            } ],
            '@stylistic/brace-style': [ 'warn', '1tbs' ],
            '@stylistic/comma-dangle': [ 'warn', {
                arrays: 'always-multiline',
                objects: 'always-multiline',
                imports: 'always-multiline',
                exports: 'always-multiline',
                functions: 'ignore',
                generics: 'ignore',
                // functions: 'never',
                // importAttrilways-multiline',
                // tuples: 'always-multiline',
            } ],
            '@stylistic/computed-property-spacing': [ 'warn', 'always' ],
            '@stylistic/function-call-spacing': [ 'warn', 'never' ],
            '@stylistic/indent': [ 'warn', 4 ],
            '@stylistic/jsx-closing-bracket-location': [ 'off' ],
            '@stylistic/jsx-closing-tag-location': [ 'warn', 'line-aligned' ],
            '@stylistic/jsx-curly-newline': [ 'warn', {
                singleline: 'consistent',
                multiline: 'consistent',
            } ],
            '@stylistic/jsx-curly-spacing': [ 'warn', {
                when: 'always',
                children: true,
            } ],
            '@stylistic/jsx-first-prop-new-line': [ 'warn', 'multiline-multiprop' ],
            '@stylistic/jsx-indent-props': [ 'warn', {
                ignoreTernaryOperator: true,
            } ],
            '@stylistic/jsx-one-expression-per-line': [ 'warn', {
                allow: 'non-jsx',
            } ],
            '@stylistic/jsx-tag-spacing': [ 'warn', {
                afterOpening: 'allow-multiline',
                beforeClosing: 'allow',
                beforeSelfClosing: 'always',
                closingSlash: 'allow',
            } ],
            '@stylistic/jsx-wrap-multilines': [ 'warn', {
                arrow: 'ignore',
                assignment: 'ignore',
                condition: 'ignore',
                declaration: 'ignore',
                logical: 'ignore',
                prop: 'ignore',
                propertyValue: 'ignore',
                return: 'ignore',
            } ],
            '@stylistic/list-style': [ 'warn', {
                empty: 'never',
                singleLine: {
                    spacing: 'always',
                    maxItems: 4,
                },
                multiLine: {
                    minItems: 1,
                },
                overrides: {
                    '<>': {
                        singleLine: {
                            spacing: 'never',
                        },
                    },
                },
            } ],
            '@stylistic/max-statements-per-line': [ 'off' ],
            '@stylistic/multiline-ternary': [ 'warn', 'always-multiline' ],
            '@stylistic/no-extra-semi': [ 'warn' ],
            '@stylistic/space-before-function-paren': [ 'warn', 'always' ],
            '@stylistic/space-in-parens': [ 'warn', 'always', {
                exceptions: [ 'empty' ],
            } ],
            '@stylistic/semi': [ 'warn', 'always' ],
            '@stylistic/semi-spacing': [ 'warn', {
                before: false,
            } ],
            '@stylistic/template-curly-spacing': [ 'warn', 'always' ],
            '@stylistic/type-generic-spacing': [ 'warn' ],
        },
    },

    {
        files: [ '**/*.cjs' ],
        languageOptions: {
            sourceType: 'commonjs',
            globals: {
                ...globals.node,
            },
        },
        rules: {
            '@typescript-eslint/no-require-imports': 'off',
        },
    },

    {
        files: [ '**/*.mjs' ],
        languageOptions: {
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
        },
        rules: {
            '@typescript-eslint/no-require-imports': 'off',
        },
    },

    {
        files: [ '**/*.css' ],
        plugins: {
            css,
        },
        language: 'css/css',
        languageOptions: {
            customSyntax: tailwind4,
        },
    },

    {
        files: [ '**/*.html' ],
        ...html.configs[ 'flat/recommended' ],
        rules: {
            '@html-eslint/indent': [ 'warn', 4, {
                tagChildrenIndent: {
                    html: 0,
                },
            } ],
        },
    },

    {
        language: 'jsonc/x',
        files: [ '*.json', '**/*.json' ],
        ignores: [ 'package-lock.json' ],
        plugins: {
            jsonc: eslintPluginJsonc,
        },
        rules: {
            'jsonc/indent': [ 'warn', 4 ],
        },
    },
];
