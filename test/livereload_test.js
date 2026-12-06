const assert = require('assert');
const { LiveReload } = require('../src/livereload');

describe('LiveReload console', function () {
  it('should preserve console errors when bind is unavailable', function () {
    let receivedThis;
    let receivedArgs;
    const browserWindow = {
      location: { href: 'http://localhost/' },
      console: {
        log () {},
        error (...args) {
          receivedThis = this;
          receivedArgs = args;
        }
      }
    };
    browserWindow.console.error.bind = undefined;

    const liveReload = new LiveReload(browserWindow);
    liveReload.console.error('diagnostic', 42);

    assert.strictEqual(receivedThis, browserWindow.console);
    assert.deepStrictEqual(receivedArgs, ['diagnostic', 42]);
  });
});
