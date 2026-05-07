import { MongoClient } from 'mongodb';
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { addTask, getTask, completeTask } from '../src/tasks.js';

const host = process.env.DB_HOST || '127.0.0.1';
const port = process.env.DB_PORT || '27017';
const username = process.env.DB_USERNAME || 'root';
const password = process.env.DB_PASSWORD || 'example';
const uri = `mongodb://${username}:${password}@${host}:${port}`;

let client;
let db;

describe('Tasks integration tests', () => {
  before(async () => {
    client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    db = client.db('testdb');
  });

  after(async () => {
    if (client) await client.close();
  });

  it('adds a task and retrieves it', async () => {
    const id = await addTask(db, 'Buy milk');
    const task = await getTask(db, id);
    assert.equal(task.title, 'Buy milk');
    assert.equal(task.done, false);
  });

  it('marks a task as complete', async () => {
    const id = await addTask(db, 'Write tests');
    const updated = await completeTask(db, id);
    assert.equal(updated.done, true);
  });
});
