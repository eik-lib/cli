import config from "@eik/eslint-config";

export default [
	...config,
	{
		rules: {
			"no-unused-vars": "off",
			// These are production dependencies that e18e recommends replacing.
			// Replacement is tracked separately, so the warnings are suppressed here.
			// - yargs: migrating to sade
			// - tar: migrating to modern-tar
			// - semver: migrating to verkit
			"e18e/ban-dependencies": [
				"error",
				{ allowed: ["yargs", "tar", "semver"] },
			],
		},
	},
	{ ignores: ["test/fixtures/*"] },
];
