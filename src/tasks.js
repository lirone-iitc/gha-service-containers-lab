export async function addTask(db, title) {
  const result = await db.collection('tasks').insertOne({ title, done: false });
  return result.insertedId;
}

export async function getTask(db, id) {
  return db.collection('tasks').findOne({ _id: id });
}

export async function completeTask(db, id) {
  await db.collection('tasks').updateOne({ _id: id }, { $set: { done: true } });
  return getTask(db, id);
}
