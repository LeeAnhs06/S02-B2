const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, 'todos.json');

function fail(message) {
  console.error(`Lỗi: ${message}`);
  process.exitCode = 1;
}

function largestId(todos) {
  return todos.reduce((largest, todo) => Math.max(largest, todo.id), 0);
}

function readState() {
  if (!fs.existsSync(dataFile)) return { todos: [], nextId: 1 };
  try {
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    if (Array.isArray(data)) {
      return { todos: data, nextId: largestId(data) + 1 };
    }
    if (data && Array.isArray(data.todos) && Number.isInteger(data.nextId) && data.nextId > 0) {
      return { todos: data.todos, nextId: Math.max(data.nextId, largestId(data.todos) + 1) };
    }
    throw new Error('Dữ liệu không hợp lệ');
  } catch {
    throw new Error('Không đọc được dữ liệu việc');
  }
}

function writeState(state) {
  fs.writeFileSync(dataFile, `${JSON.stringify(state, null, 2)}\n`, 'utf8');
}

function takeNextId(state) {
  const id = state.nextId;
  state.nextId += 1;
  return id;
}

function validDueDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

function main(args) {
  const [command, ...params] = args;
  let state;
  try {
    state = readState();
  } catch (error) {
    fail(error.message);
    return;
  }

  if (command === 'add') {
    const dueIndex = params.indexOf('--due');
    const title = (dueIndex === -1 ? params : params.slice(0, dueIndex)).join(' ');
    if (title.trim() === '') return fail('Tên việc không được rỗng.');
    let due;
    if (dueIndex !== -1) {
      if (dueIndex === 0 || params.length !== dueIndex + 2 || !validDueDate(params[dueIndex + 1])) {
        return fail('Hạn phải có dạng ngày hợp lệ YYYY-MM-DD.');
      }
      due = params[dueIndex + 1];
    }
    const todo = { id: takeNextId(state), title, done: false, ...(due ? { due } : {}) };
    state.todos.push(todo);
    try {
      writeState(state);
      console.log(`Đã thêm #${todo.id}: ${todo.title}`);
    } catch {
      fail('Không lưu được dữ liệu việc.');
    }
    return;
  }

  if (command === 'list') {
    if (state.todos.length === 0) {
      console.log('Chưa có việc nào.');
      return;
    }
    for (const todo of state.todos) {
      const dueText = todo.due ? ` (hạn ${todo.due})` : '';
      console.log(`#${todo.id} [${todo.done ? 'x' : ' '}] ${todo.title}${dueText}`);
    }
    return;
  }

  if (command === 'done') {
    const id = Number(params[0]);
    if (!Number.isInteger(id) || id < 1) return fail('Số việc không hợp lệ.');
    const todo = state.todos.find(item => item.id === id);
    if (!todo) return fail(`Không có việc #${id}.`);
    todo.done = true;
    try {
      writeState(state);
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
    const todo = state.todos.find(item => item.id === id);
    if (!todo) return fail(`Không có việc #${id}.`);
    if (title.trim() === '') return fail('Tên việc không được rỗng.');
    todo.title = title;
    try {
      writeState(state);
      console.log(`Đã đổi tên #${todo.id}: ${todo.title}`);
    } catch {
      fail('Không lưu được dữ liệu việc.');
    }
    return;
  }

  if (command === 'delete') {
    const id = Number(params[0]);
    if (!Number.isInteger(id) || id < 1) return fail('Số việc không hợp lệ.');
    const index = state.todos.findIndex(item => item.id === id);
    if (index === -1) return fail(`Không có việc #${id}.`);
    const [removed] = state.todos.splice(index, 1);
    try {
      writeState(state);
      console.log(`Đã xóa #${removed.id}: ${removed.title}`);
    } catch {
      fail('Không lưu được dữ liệu việc.');
    }
    return;
  }

  fail('Lệnh không hợp lệ. Dùng add, list, done, rename hoặc delete.');
}

main(process.argv.slice(2));
