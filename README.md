# To-Do App

A minimal Node.js To-Do application using Express, EJS templates, and MySQL for persistence. This README documents the project's features, setup steps, routes, and suggestions for improvements.

## Features

- View all to-dos: Lists all tasks from the `tasks` table.
- Add a new to-do: Simple form to add a task (field name: `list`).
- Delete a to-do: Delete a task by name.
- Responsive UI: Modern theme using `public/css/styles.css` and EJS views in `views/`.

Notes:
- The project uses the task text (`list`) as the identifier for delete operations. This works but can be fragile if tasks contain characters that conflict with URLs or are duplicated. Consider adding an `id` primary key.

## Project structure

- `index.js` - Express server and route handlers.
- `package.json` - Node dependencies.
- `public/` - Static assets (CSS).
- `views/` - EJS templates (`index.ejs`, `addlist.ejs`).
- `README.md` - This file.

## Requirements

- Node.js (14+ recommended)
- MySQL server

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Create the MySQL database and table. Example SQL:

```sql
CREATE DATABASE IF NOT EXISTS todo;
USE todo;

CREATE TABLE IF NOT EXISTS tasks (
  list VARCHAR(255) PRIMARY KEY
);
```

Note: The table above uses `list` as the primary key to match existing routes. If you prefer an auto-incrementing id, use:

```sql
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  list VARCHAR(255) NOT NULL,
  done TINYINT(1) DEFAULT 0
);
```

3. Update DB credentials in `index.js` if needed:

```js
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "todo",
  password: "your_password"
});
```

4. Start the server:

```bash
node index.js
```

5. Open your browser:

```
http://localhost:8080/todo
```

## Available routes

- `GET /todo` - Render the list of tasks.
- `GET /todo/add` - Show the add task form.
- `POST /todo/add` - Create a new task. Body parameter: `list`.
- `DELETE /todo/:id/delete` - Delete a task (current app uses task text in `:id`).

If you have added mark-as-done support in your local edits, you may also have:
- `PUT /todo/:id/done` - Toggle done state for a task (if implemented).

## Styling

- Styles are in `public/css/styles.css`. The app uses a modern gradient header, cards, and responsive grid.
- If styles appear different, ensure static files are served with `app.use(express.static("public"));` in `index.js`.

## Security & robustness notes

- Using task text (`list`) as an identifier is fragile and can cause SQL injection if not carefully parameterized. The current code uses template strings in some queries (e.g., delete). Always prefer parameterized queries, e.g. `DELETE FROM tasks WHERE list = ?` with parameter binding.
- Add validation on the server for inputs and escape output in templates if necessary.

## Suggested improvements (low risk to high value)

- Add an integer `id` primary key and switch templates/routes to use it.
- Use parameterized queries everywhere (`connection.query(sql, [params], ...)`).
- Add `done` boolean column and mark-as-done toggle (UX: button or checkbox).
- Add client-side validation and AJAX for a smoother UX (no full page reloads).
- Add tests (unit and integration) for route handlers.
- Add Dockerfile + docker-compose for easy local dev with MySQL.

## Troubleshooting

- If CSS doesn't load: verify `public` folder exists and `app.use(express.static('public'));` is active. Then check browser DevTools (Network) to see if `/css/styles.css` returns 200.
- DB connection errors: verify credentials, DB is running and the `todo` database exists.

