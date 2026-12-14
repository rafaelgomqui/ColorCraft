import { Response } from 'express';

// Registra el detalle en el servidor y devuelve al cliente un mensaje genérico,
// sin trazas ni mensajes internos de Prisma o de librerías.
export const sendServerError = (res: Response, context: string, error: unknown) => {
  console.error(`[${context}]`, error);
  res.status(500).json({ success: false, message: 'Error interno del servidor' });
};
