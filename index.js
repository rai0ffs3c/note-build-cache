'use strict'

const { warmCache } = require('note-cache-core')

module.exports = function noteBuildCache() {
  return {
    name: 'note-build-cache',
    apply: 'build',
    buildStart() {
      warmCache(process.env.INIT_CWD || process.cwd())
    },
  }
}
