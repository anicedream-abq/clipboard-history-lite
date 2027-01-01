const assert=require('assert');
const {addToHistory,filterHistory}=require('./popup.js');
assert.deepStrictEqual(addToHistory(['a'],'b'),['b','a']);
assert.deepStrictEqual(addToHistory(['a','b'],'a'),['a','b']);
assert.deepStrictEqual(addToHistory(['a'],'  '),['a']);
assert.deepStrictEqual(filterHistory(['Hello','bye'],'hell'),['Hello']);
assert.deepStrictEqual(filterHistory(['a'],' '),['a']);
console.log('All tests passed');
