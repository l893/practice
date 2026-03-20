# react practice

Области хранения данных:

- база данных на json-server
- BFF (backend for frontend)
- redux store (на клиенте)

Сущности приложения:

- пользователь: БД (список пользователей), BFF (сессия текущего пользователя), redux store (отображение в браузере)
- роль пользователя: БД (список ролей), BFF (сессия пользователя с ролью), redux store (использование на клиенте)
- статья: БД (список статей), redux store (отображение в браузере)
- комментарий: БД (список комментариев), redux store (отображение в браузере)

Таблицы БД:

- пользователи - users: id / login / password / registed_at / role_id
- роли - roles: id / name
- статьи - posts: id / title / image_url / content / published_at
- комментарии - comments: id/ author_id / post_id / content / published_at

Схема состояния на BFF:

- сессия текущего пользователя: login / password / role

Схема для redux store (на клиенте):

- user: id / login / roleId / session
- posts: массив, где один элемент - это post: id / title / imageUrl / publishedAt / commentCount
- post: id / title / imageUrl / content / publishedAt / comments: массив, где один элемент - это comment: id / author / content/ publishedAt
- users: массив, где один элемент - это user: id / login / registedAt / role
