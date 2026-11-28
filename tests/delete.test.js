const { test } = require('node:test');
const assert = require('node:assert/strict');

const { TodoList } = require('../todo.js');

// TEST 5: Delete a task
test('should delete a task', () => {
    const todo = new TodoList();

    const task = todo.add('Study CSS');

    todo.delete(task.id);

    assert.equal(todo.list().length, 0);
});