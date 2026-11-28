
const { test } = require('node:test');
const assert = require('node:assert/strict');

const { TodoList } = require('../todo.js');

// TEST 6: Search for a task
test('should search tasks without considering uppercase or lowercase', () => {
    const todo = new TodoList();

    todo.add('Study JavaScript');

    const result = todo.search('javascript');

    assert.equal(result.length, 1);
});