const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

async function hashPassword(plain) {
  // TODO: Neu plain khong phai string hoac la chuoi rong -> throw new Error('password required')
  // TODO: Tra ve hash bcrypt voi SALT_ROUNDS = 10
  throw new Error('Not implemented');
}

async function verifyPassword(plain, hash) {
  // TODO: Dung bcrypt.compare(plain, hash)
  // TODO: Neu hash khong hop le (vd: null, chuoi rac) -> tra ve false, KHONG throw
  throw new Error('Not implemented');
}

function isStrongPassword(plain) {
  // TODO: tra ve true neu:
  //   - plain la string
  //   - do dai >= 8
  //   - co it nhat 1 chu cai [A-Za-z]
  //   - co it nhat 1 chu so [0-9]
  // Nguoc lai tra ve false
  return false;
}

async function registerUser(username, password, store) {
  // TODO:
  // 1. Neu username khong phai string hoac rong -> throw new Error('username required')
  // 2. Neu store.has(username) -> throw new Error('username exists')
  // 3. Neu !isStrongPassword(password) -> throw new Error('weak password')
  // 4. hash = await hashPassword(password)
  // 5. store.set(username, { username, hash })
  // 6. return { username }   (KHONG kem hash/password)
  throw new Error('Not implemented');
}

module.exports = {
  hashPassword,
  verifyPassword,
  isStrongPassword,
  registerUser,
  SALT_ROUNDS,
};
