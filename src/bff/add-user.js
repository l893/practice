import { generateDate } from './generate-date';

export const addUser = (login, password) =>
  fetch('http://localhost:3005/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify({
      // login: login, //! Если свойство и значение совпадают, можно использовать сокращённую запись
      login,
      // password: password,
      password,
      registed_at: generateDate(),
      role_id: 2,
    }),
  }).then((createdUser) => createdUser.json());
