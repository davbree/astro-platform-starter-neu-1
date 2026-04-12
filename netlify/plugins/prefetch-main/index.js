const { execSync } = require('node:child_process');

function ensureLocalMain(utils) {
    try {
        execSync('git rev-parse --verify main', { stdio: 'ignore' });
        return;
    } catch {
        // no local main; fall through
    }
    try {
        execSync('git fetch --no-tags --depth=1 origin main:main', { stdio: 'inherit' });
    } catch (e) {
        utils.build.failPlugin(`Could not create local main branch needed by Stackbit: ${e.message}`);
    }
}

module.exports = {
    onPreBuild: ({ utils }) => ensureLocalMain(utils),
    onPreDev: ({ utils }) => ensureLocalMain(utils)
};
