const { withGradleProperties } = require('@expo/config-plugins');

/**
 * Kotlin's incremental compiler crashes computing relative paths when the
 * project (D:) and Gradle/pub caches (C:) are on different drives on this
 * machine ("this and base files have different roots"). Hit on the old
 * Flutter build; applied here proactively since `expo prebuild` regenerates
 * android/gradle.properties from scratch on every run.
 */
function withKotlinIncrementalFix(config) {
  return withGradleProperties(config, (config) => {
    const extra = [
      { type: 'property', key: 'kotlin.incremental', value: 'false' },
      { type: 'property', key: 'kotlin.incremental.useClasspathSnapshot', value: 'false' },
    ];
    for (const entry of extra) {
      const exists = config.modResults.some(
        (item) => item.type === 'property' && item.key === entry.key
      );
      if (!exists) {
        config.modResults.push(entry);
      }
    }
    return config;
  });
}

module.exports = withKotlinIncrementalFix;
