export default {
  "*.{ts,tsx}": [
    "yarn eslint --fix",
    // Passing a function tells lint-staged to run this command globally
    // without appending the staged file paths
    () => "yarn typescript"
  ]
};
