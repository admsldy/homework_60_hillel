// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі

// Створюємо EXPRESS сервер

import express from 'express';
import router from './routes/index.mjs';

const PORT = 3000;

const app = express();

app.use(express.json());
app.use(router)

app.use((req, res) => {
    res.status(404).send('Not Found');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Internal Server Error');
});
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



// Експорт для тестів
 export { server, app };
