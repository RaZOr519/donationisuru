import { google } from 'googleapis';

export interface Donation {
  id: string;
  name: string;
  amount: string;
  date: string;
  message: string;
}

export async function getDonations(): Promise<Donation[]> {
  const email = process.env.GOOGLE_CLIENT_EMAIL;
  // Handle the newline characters that might be escaped in some environments
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!email || !privateKey || !sheetId) {
    throw new Error('MISSING_CREDENTIALS');
  }

  try {
    const scopes = ['https://www.googleapis.com/auth/spreadsheets.readonly'];

    const auth = new google.auth.JWT({
      email,
      key: privateKey,
      scopes,
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Assumes the first sheet is named "Sheet1" and has columns A through D:
    // Name, Amount, Date, Message
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: 'Sheet1!A2:D', // Skip header row
    });

    const rows = response.data.values || [];
    return [...rows].reverse().map((row, index) => ({
      id: index.toString(),
      name: row[0] || 'Anonymous',
      amount: row[1] || '$0.00',
      date: row[2] || '',
      message: row[3] || '',
    }));
  } catch (error: any) {
    console.error('Error fetching Google Sheets data:', error);
    throw new Error('API_ERROR');
  }
}
