import { z } from 'zod';

export const RoleEnum = z.enum(['ADMIN', 'TECHNICAL', 'ASSISTANT']);

export const ClientSchema = z.object({
    id: z.string().optional(), // Sheet row ID
    name: z.string(),
    phone: z.string(),
    email: z.string().email().optional(),
    history: z.string().optional(),
    createdAt: z.string().optional(),
});

export const AppointmentSchema = z.object({
    id: z.string().optional(),
    clientId: z.string(),
    date: z.string(), // ISO date
    time: z.string(),
    serviceType: z.string(),
    status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']),
    notes: z.string().optional(),
});

export const InventoryItemSchema = z.object({
    id: z.string().optional(),
    name: z.string(),
    quantity: z.number(),
    unit: z.string(),
    minThreshold: z.number(),
    status: z.enum(['OK', 'LOW', 'OUT_OF_STOCK']),
});

export type Client = z.infer<typeof ClientSchema>;
export type Appointment = z.infer<typeof AppointmentSchema>;
export type InventoryItem = z.infer<typeof InventoryItemSchema>;
export type Role = z.infer<typeof RoleEnum>;
