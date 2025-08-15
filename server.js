import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import express from 'express';
import { Server } from 'socket.io';
import formatMessage from './utils/messages.js';
import { userJoin, getCurrentUser } from './utils/users.js';

//=====================================================================================================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const botName = 'SashKO 4at Bot';

//=====================================================================================================================

io.on('connection', (socket) => {
    socket.on('joinRoom', ({ username, room }) => {
        const user = userJoin(socket.id, username, room);

        socket.join(user.room);

        socket.emit('message', formatMessage(botName, 'Welcome to the SashKO 4at!'));

        socket.broadcast.to(user.room).emit('message', formatMessage(botName, 'A new user has joined the chat!'));
    });

    socket.on('chatMessage', (msg) => {
        io.emit('message', formatMessage('USER', msg));
    });

    socket.on('disconnect', () => {
        io.emit('message', formatMessage(botName, 'A user has left the chat!'));
    });
});

//=====================================================================================================================

const PORT = process.env.POST || 3000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
