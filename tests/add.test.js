const { test } = require('node:test');
const assert = require('node:assert/strict');

const { TodoList } = require('../todo.js');

// TEST 1: Add a task
test('should add a new task', () => {
    const todo = new TodoList();

    const task = todo.add('Study JavaScript');

    assert.equal(task.title, 'Study JavaScript');
    assert.equal(task.completed, false);
    assert.equal(task.priority, 'Medium');
    assert.equal(todo.list().length, 1);
});

// TEST 2: Reject an empty title
test('should reject an empty task title', () => {
    const todo = new TodoList();

    assert.throws(() => {
        todo.add('   ');
    }, /title must not be empty/);
});