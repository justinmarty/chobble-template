/**
 * Build-time environment flags for external third-party script emission.
 */
export default () => ({
  enableExternalScripts:
    process.env.WORKERS_CI === "1" ||
    process.env.ENABLE_EXTERNAL_SCRIPTS === "1",
});
