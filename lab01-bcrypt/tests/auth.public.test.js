const {
  hashPassword,
  verifyPassword,
  isStrongPassword,
  registerUser,
} = require('../src/auth');

describe('Lab 01 - public smoke tests', () => {
  test('hashPassword tra ve string khac plain', async () => {
    const hash = await hashPassword('matkhau123');
    expect(typeof hash).toBe('string');
    expect(hash).not.toBe('matkhau123');
  });

  test('verifyPassword khop voi hash do chinh hashPassword tao ra', async () => {
    const hash = await hashPassword('matkhau123');
    await expect(verifyPassword('matkhau123', hash)).resolves.toBe(true);
    await expect(verifyPassword('sai-mat-khau', hash)).resolves.toBe(false);
  });

  test('isStrongPassword nhan dien mat khau yeu/manh', () => {
    expect(isStrongPassword('abc')).toBe(false);
    expect(isStrongPassword('abcdefgh')).toBe(false);
    expect(isStrongPassword('12345678')).toBe(false);
    expect(isStrongPassword('abc12345')).toBe(true);
  });

  test('registerUser luu vao store va khong tra hash ra ngoai', async () => {
    const store = new Map();
    const result = await registerUser('tuan', 'matkhau123', store);
    expect(result).toEqual({ username: 'tuan' });
    expect(result.hash).toBeUndefined();
    expect(store.has('tuan')).toBe(true);
  });
});
