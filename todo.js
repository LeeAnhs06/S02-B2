const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, 'todos.json');

function fail(message) {
  console.error(`Lỗi: ${message}`);
  process.exitCode = 1;
}

function readTodos() {
  if (!fs.existsSync(dataFile)) return [];
  try {
    const todos = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    if (!Array.isArray(todos)) throw new Error('Dữ liệu không hợp lệ');
    return todos;
  } catch {
    throw new Error('Không đọc được dữ liệu việc');
  }
}

function writeTodos(todos) {
  fs.writeFileSync(dataFile, `${JSON.stringify(todos, null, 2)}\n`, 'utf8');
}

function nextId(todos) {
  return todos.reduce((largest, todo) => Math.max(largest, todo.id), 0) + 1;
}

function main(args) {
  const [command, ...params] = args;
  let todos;
  try {
    todos = readTodos();
  } catch (error) {
    fail(error.message);
    return;
  }

  if (command === 'add') {
    const title = params.join(' ');
    if (title.trim() === '') return fail('Tên việc không được rỗng.');
    const todo = { id: nextId(todos), title, done: false };
    todos.push(todo);
    try {
      writeTodos(todos);
      console.log(`Đã thêm #${todo.id}: ${todo.title}`);
    } catch {
      fail('Không lưu được dữ liệu việc.');
    }
    return;
  }

  if (command === 'list') {
    if (todos.length === 0) {
      console.log('Chưa có việc nào.');
      return;
    }
    for (const todo of todos) {
      console.log(`#${todo.id} [${todo.done ? 'x' : ' '}] ${todo.title}`);
    }
    return;
  }

  if (command === 'done') {
    const id = Number(params[0]);
    if (!Number.isInteger(id) || id < 1) return fail('Số việc không hợp lệ.');
    const todo = todos.find(item => item.id === id);
    if (!todo) return fail(`Không có việc #${id}.`);
    todo.done = true;
    try {
      writeTodos(todos);
      console.log(`Đã xong #${todo.id}: ${todo.title}`);
    } catch {
      fail('Không lưu được dữ liệu việc.');
    }
    return;
  }

  if (command === 'rename') {
    const id = Number(params[0]);
    const title = params.slice(1).join(' ');
    if (!Number.isInteger(id) || id < 1) return fail('Số việc không hợp lệ.');
    const todo = todos.find(item => item.id === id);
    if (!todo) return fail(`Không có việc #${id}.`);
    if (title.trim() === '') return fail('Tên việc không được rỗng.');
    todo.title = title;
    try {
      writeTodos(todos);
      console.log(`Đã đổi tên #${todo.id}: ${todo.title}`);
    } catch {
      fail('Không lưu được dữ liệu việc.');
    }
    return;
  }

  fail('Lệnh không hợp lệ. Dùng add, list, done hoặc rename.');
}

main(process.argv.slice(2));
