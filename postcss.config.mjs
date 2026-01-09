/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

// CssSyntaxError: tailwindcss: /root/work/xinc/playground/chat-sdk/app/globals.css:1:1
// : Cannot apply unknown utility class `!`
//     [at Input.error (turbopack:///[project]/node_modules/.pnpm/postcss@8.5.6/node_mo
// dules/postcss/lib/input.js:135:16)]
//     [at Root.error (turbopack:///[project]/node_modules/.pnpm/postcss@8.5.6/node_mod
// ules/postcss/lib/node.js:146:32)]
//     [at Object.Once (/root/work/xinc/playground/chat-sdk/node_modules/.pnpm/@tailwin
// dcss+postcss@4.1.18/node_modules/@tailwindcss/postcss/dist/index.js:10:6911)]
//     [at async LazyResult.runAsync (turbopack:///[project]/node_modules/.pnpm/postcss
// @8.5.6/node_modules/postcss/lib/lazy-result.js:293:11)]
//     [at async transform (turbopack:///[turbopack-node]/transforms/postcss.ts:70:34)]
//     [at async run (turbopack:///[turbopack-node]/ipc/evaluate.ts:92:23)]
