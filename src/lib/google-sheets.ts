import { google } from 'googleapis';

// SCOPES for reading and writing to Sheets and Drive
const SCOPES = [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive',
];

// Singleton for Auth
const getAuth = async () => {
    const auth = new google.auth.GoogleAuth({
        credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS || '{}'),
        scopes: SCOPES,
    });
    return auth;
};

// Get Sheets Client
export const getSheetsClient = async () => {
    const auth = await getAuth();
    return google.sheets({ version: 'v4', auth });
};

// Helper: Read all rows from a sheet (acting as a table)
export const getSheetData = async (spreadsheetId: string, range: string) => {
    const sheets = await getSheetsClient();
    const response = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range,
    });
    return response.data.values || [];
};

// Helper: Append a row (acting as INSERT)
export const appendSheetRow = async (
    spreadsheetId: string,
    range: string,
    values: string[]
) => {
    const sheets = await getSheetsClient();
    const response = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
            values: [values],
        },
    });
    return response.data;
};
