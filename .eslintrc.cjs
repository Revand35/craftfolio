module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  extends: ["eslint:recommended", "plugin:react/recommended", "plugin:react-hooks/recommended"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module", ecmaFeatures: { jsx: true } },
  settings: { react: { version: "detect" } },
  ignorePatterns: ["dist", "node_modules"],
  rules: {
    "react/prop-types": "off",
    "react/react-in-jsx-scope": "off",
    // react-three-fiber renders intrinsic three.js elements (mesh, boxGeometry,
    // meshStandardMaterial, ambientLight, ...) whose props aren't real DOM
    // attributes — this rule doesn't know about them, so scope it down instead
    // of flagging valid r3f JSX as unknown properties.
    "react/no-unknown-property": [
      "error",
      {
        ignore: [
          "position",
          "rotation",
          "scale",
          "args",
          "intensity",
          "flatShading",
          "emissive",
          "emissiveIntensity",
          "transparent",
          "depthWrite",
        ],
      },
    ],
  },
};
