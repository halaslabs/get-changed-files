// @actions/* v3+ are ESM-only (exports has only an "import" condition),
// so let Jest resolve that condition for those packages.
module.exports = (path, options) =>
  options.defaultResolver(path, {
    ...options,
    conditions: path.startsWith('@actions/')
      ? [...(options.conditions || []), 'import']
      : options.conditions
  })
