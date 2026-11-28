const { test } = require('node:test');
const assert = require('node:assert/strict');

const { TodoList } = require('../todo.js');

// TEST 3: Complete a task
test('should mark a task as completed', () => {
    const todo = new TodoList();

    const task = todo.add('Study Python');

    todo.complete(task.id);

    assert.equal(task.completed, true);
});

// TEST 4: Reopen a completed task
test('should reopen a completed task', () => {
    const todo = new TodoList();

    const task = todo.add('Study HTML');

    todo.complete(task.id);
    todo.reopen(task.id);

    assert.equal(task.completed, false);
});