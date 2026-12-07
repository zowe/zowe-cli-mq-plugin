# Changelog

All notable changes to the IBM® MQ Plug-in for Zowe CLI will be documented in this file.

## Recent Changes

- BugFix: Updated the minimum supported Node.js version to 22.11.0. [#162](https://github.com/zowe/zowe-cli-mq-plugin/pull/162)

## `4.0.2`

- BugFix: Updated dependencies for technical currency. [#161](https://github.com/zowe/zowe-cli-mq-plugin/pull/161)

## `4.0.1`

- Breaking: Changed the default value of the `reject-unauthorized` option to `true` so that TLS certificates presented by the IBM MQ REST API are validated by default, preventing credentials from being sent over an unverified connection. Profiles or commands relying on the previous insecure default must now explicitly pass `--reject-unauthorized false`. [#127](https://github.com/zowe/zowe-cli-mq-plugin/pull/127)
- BugFix: Updated minimum supported version of Node from 18 to 20. Added Node 24 support. [#91](https://github.com/zowe/zowe-cli-mq-plugin/pull/91)

## `4.0.0`

- MAJOR: v4.0.0 release

## `4.0.0-next.202409202037`

- Update: Final prerelease

## `4.0.0-next.202403081534`

- BugFix: Add missing npm-shrinkwrap
- V3 Breaking: Increased minimum Node engine version to 18.12.0. [#64](https://github.com/zowe/zowe-cli-mq-plugin/pull/64)

## `3.0.1`

- BugFix: Fixed GitHub repository URL in package.json.

## `3.0.0`

- Major: Updated for V2 compatibility. See the prerelease items below for more details.

## `3.0.0-next.202204141925`

- BugFix: Removed deprecated profiles API calls
- BugFix: Fixed prompting in daemon mode
- BugFix: Remove APIML Conn Lookup until the IMS definition for APIML is known.

## `3.0.0-next.202202071746`

- BugFix: Pruned dev dependencies from npm-shrinkwrap file.

## `3.0.0-next.202201261902`

- BugFix: Included an npm-shrinkwrap file to lock-down all transitive dependencies.

## `3.0.0-next.202107021902`

- Enhancement: Add apimlConnLookup properties to enable auto-config through APIML. A valid apiId must still be identified.

## `3.0.0-next.202104261401`

- Remove @zowe/cli peer dependency to better support NPM v7

## `2.0.3`

- BugFix: Pruned dev dependencies from npm-shrinkwrap file.

## `2.0.2`

- BugFix: Included an npm-shrinkwrap file to lock-down all transitive dependencies.

## `2.0.1`

- Fix plugin install warnings
- Fix readme typos and broken links
- Tag @zowe-v1-lts

## `2.0.0`

- Change name to become conformant
- Remove lock file in GitHub

## `1.0.0`

- Initial release
