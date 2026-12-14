import dotenv from 'dotenv';

dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

// Sin un secreto robusto cualquiera podría firmar tokens válidos: no arrancamos.
if (!jwtSecret || jwtSecret.length < 32) {
  console.error('ERROR: JWT_SECRET debe estar definido en .env y tener al menos 32 caracteres.');
  process.exit(1);
}

export const config = {
  port: Number(process.env.PORT) || 3001,
  jwtSecret,
  // Orígenes permitidos por CORS, separados por comas.
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
};
