import { getSheetData, appendSheetRow } from '@/lib/google-sheets';
import { Client, ClientSchema } from '@/types/schema';

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID!;
const RANGE = 'Clients!A2:F'; // Assumptions: Row 1 is header

export const clientService = {
    getAll: async (): Promise<Client[]> => {
        const rows = await getSheetData(SPREADSHEET_ID, RANGE);
        return rows.map((row, index) => ({
            id: row[0] || `row-${index + 2}`, // Mock ID if not present
            name: row[1],
            phone: row[2],
            email: row[3],
            history: row[4],
            createdAt: row[5],
        })) as Client[];
    },

    create: async (data: Omit<Client, 'id'>) => {
        const validated = ClientSchema.omit({ id: true }).parse(data);
        // TODO: Generate ID properly in application or use Sheet formula
        const newId = crypto.randomUUID();

        // Map to sheet columns order
        const row = [
            newId,
            validated.name,
            validated.phone,
            validated.email || '',
            validated.history || '',
            new Date().toISOString(),
        ];

        await appendSheetRow(SPREADSHEET_ID, RANGE, row);
        return { id: newId, ...validated };
    }
};
