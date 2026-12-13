/**
 * The visual builder is off unless BUILDER_ENABLED=1 is set for the environment (local development with
 * CMS_LOCAL_DB=1 has it on). Turning it off hides the builder tools only; builder sections already on pages keep
 * rendering, because their HTML is stored with the page.
 */
export const builderEnabled = () => process.env.BUILDER_ENABLED === '1' || process.env.CMS_LOCAL_DB === '1';
