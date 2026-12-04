const DEFAULT_DEV_ORIGINS = [
    'http://localhost:5173',
    'http://localhost:3000',
];

export const getAllowedOrigins = () => {
    const extraOrigins = (process.env.CORS_ORIGINS || '')
        .split(',')
        .map((origin) => origin.trim().replace(/\/$/, ''))
        .filter(Boolean);

    const clientUrl = (process.env.CLIENT_URL || '').trim().replace(/\/$/, '');

    return [...new Set([
        ...DEFAULT_DEV_ORIGINS,
        clientUrl,
        ...extraOrigins,
    ].filter(Boolean))];
};

export const corsOriginValidator = (origin, callback) => {
    const allowedOrigins = getAllowedOrigins();
    const isDev = process.env.NODE_ENV !== 'production';

    if (!origin || allowedOrigins.includes(origin) || isDev) {
        return callback(null, true);
    }

    return callback(new Error(`Origin ${origin} not allowed by CORS`));
};

