// plugins/withGradleProperties.js
const { withGradleProperties } = require("expo/config-plugins");

function setGradleProperty(modResults, key, value) {
  const existing = modResults.find(
    (item) => item.type === "property" && item.key === key
  );

  if (existing) {
    existing.value = value;
  } else {
    modResults.push({
      type: "property",
      key,
      value,
    });
  }
}

module.exports = function withCustomGradleProperties(config) {
  return withGradleProperties(config, (config) => {
    setGradleProperty(config.modResults, "reactNativeArchitectures", "arm64-v8a");
    return config;
  });
};