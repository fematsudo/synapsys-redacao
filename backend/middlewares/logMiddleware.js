const logMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const usuario = req.usuario ? `[${req.usuario.email}]` : '[Anônimo]';

    console.log(
        `${timestamp} - ${req.method} ${req.originalUrl} ${usuario}`
    );

    next();
};

export { logMiddleware };