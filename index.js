const { startServer } = require('./src/server.js');
const PORT = process.env.PORT || 3000;

startServer(PORT)
    .then(port => {
        console.log(`Server is running on port ${port}`);
    })
    .catch(err => {
        console.error('Failed to start server:', err);
        process.exit(1);
    });
