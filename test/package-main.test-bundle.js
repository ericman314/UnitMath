const { execFileSync } = require('child_process')
const path = require('path')

it('loads the package via its legacy main entry point', () => {
  // A package directory import uses main rather than conditional exports.
  const output = execFileSync(process.execPath, ['-p', "require('.')('2 m').to('cm').getValue()"], {
    cwd: path.resolve(__dirname, '..'),
    encoding: 'utf8'
  })
  expect(output.trim()).toBe('200')
})
