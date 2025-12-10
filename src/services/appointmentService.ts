import { getSheetData, appendSheetRow } from '@/lib/google-sheets';
import { Appointment, AppointmentSchema } from '@/types/schema';

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID!;
const RANGE = 'Appointments!A2:G';

export const appointmentService = {
    getAll: async (): Promise<Appointment[]> => {
        const rows = await getSheetData(SPREADSHEET_ID, RANGE);
        return rows.map((row, index) => ({
            id: row[0],
            clientId: row[1],
            date: row[2],
            time: row[3],
            serviceType: row[4],
            status: row[5] as any,
            notes: row[6],
        })) as Appointment[];
    },

    create: async (data: Omit<Appointment, 'id'>) => {
        const validated = AppointmentSchema.omit({ id: true }).parse(data);
        const newId = crypto.randomUUID();

        const row = [
            newId,
            validated.clientId,
            validated.date,
            validated.time,
            validated.serviceType,
            validated.status,
            validated.notes || ''
        ];

        await appendSheetRow(SPREADSHEET_ID, RANGE, row);
        return { id: newId, ...validated };
    }
};
