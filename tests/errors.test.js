const { test } = require('node:test');
const assert = require('node:assert/strict');

const { TodoList } = require('../todo.js');

// TEST 7: Reject an invalid task ID
test('should throw an error when task does not exist', () => {
    const todo = new TodoList();

    assert.throws(() => {
        todo.complete(999);
    }, { name: 'TaskNotFoundError' });
});