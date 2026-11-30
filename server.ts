import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as XLSX from 'xlsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const EXCEL_FILE_PATH = path.join(DATA_DIR, 'chromatics_leads.xlsx');
const SHEET_NAME = 'Consultation Leads';

interface LeadRow {
  'Ref ID': string;
  'Client Name': string;
  'WhatsApp Mobile': string;
  'Project City': string;
  'Estimated Budget': string;
  'Submitted At': string;
}

/**
 * Ensures the Excel workbook (`data/chromatics_leads.xlsx`) exists and appends a new lead row.
 * Also supports optional forwarding to an external Excel Online / Power Automate / Google Sheets
 * webhook via `process.env.EXCEL_WEBHOOK_URL`.
 */
function appendLeadToExcelWorkbook(lead: LeadRow): number {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  let workbook: XLSX.WorkBook;
  let existingRows: LeadRow[] = [];

  if (fs.existsSync(EXCEL_FILE_PATH)) {
    workbook = XLSX.readFile(EXCEL_FILE_PATH);
    const sheet = workbook.Sheets[SHEET_NAME];
    if (sheet) {
      existingRows = XLSX.utils.sheet_to_json<LeadRow>(sheet);
    }
  } else {
    workbook = XLSX.utils.book_new();
  }

  const updatedRows = [...existingRows, lead];
  const updatedSheet = XLSX.utils.json_to_sheet(updatedRows);

  // Set clean column widths for Excel readability
  updatedSheet['!cols'] = [
    { wch: 14 },
    { wch: 24 },
    { wch: 18 },
    { wch: 18 },
    { wch: 26 },
    { wch: 26 },
  ];

  if (workbook.SheetNames.includes(SHEET_NAME)) {
    workbook.Sheets[SHEET_NAME] = updatedSheet;
  } else {
    XLSX.utils.book_append_sheet(workbook, updatedSheet, SHEET_NAME);
  }

  XLSX.writeFile(workbook, EXCEL_FILE_PATH);
  return updatedRows.length;
}

function readLeadsFromExcelWorkbook(): LeadRow[] {
  if (!fs.existsSync(EXCEL_FILE_PATH)) {
    return [];
  }
  const workbook = XLSX.readFile(EXCEL_FILE_PATH);
  const sheet = workbook.Sheets[SHEET_NAME];
  return sheet ? XLSX.utils.sheet_to_json<LeadRow>(sheet) : [];
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  // Store consultation form submission into Excel (.xlsx) workbook
  app.post('/api/leads', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const refId = typeof body.refId === 'string' ? body.refId.trim() : '';
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const city = typeof body.city === 'string' ? body.city.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const submittedAt =
      typeof body.submittedAt === 'string' ? body.submittedAt : new Date().toISOString();

    if (!refId || !name || !phone || !city || !budget) {
      res.status(400).json({ error: 'All consultation fields are required.' });
      return;
    }

    const row: LeadRow = {
      'Ref ID': refId,
      'Client Name': name,
      'WhatsApp Mobile': phone,
      'Project City': city,
      'Estimated Budget': budget,
      'Submitted At': submittedAt,
    };

    try {
      const totalLeads = appendLeadToExcelWorkbook(row);

      // Optional external Excel Online / Power Automate / Google Sheets webhook
      const webhookUrl = process.env.EXCEL_WEBHOOK_URL;
      if (webhookUrl) {
        fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(row),
        }).catch(() => {
          // External webhook failure should not block primary local Excel persistence
        });
      }

      res.status(201).json({
        ok: true,
        refId,
        totalLeads,
        excelFile: 'data/chromatics_leads.xlsx',
      });
    } catch (err) {
      console.error('Failed to store lead in Excel workbook:', err);
      res.status(500).json({ error: 'Unable to persist consultation lead to Excel.' });
    }
  });

  // Read stored Excel rows as JSON
  app.get('/api/leads', (_req: Request, res: Response) => {
    try {
      const leads = readLeadsFromExcelWorkbook();
      res.json({ leads, total: leads.length });
    } catch {
      res.status(500).json({ error: 'Unable to read Excel leads workbook.' });
    }
  });

  // Download the live Excel (.xlsx) workbook
  app.get('/api/leads/export', (_req: Request, res: Response) => {
    try {
      if (!fs.existsSync(EXCEL_FILE_PATH)) {
        const emptySheet = XLSX.utils.json_to_sheet([]);
        const emptyBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(emptyBook, emptySheet, SHEET_NAME);
        const buffer = XLSX.write(emptyBook, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
        res.setHeader(
          'Content-Type',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader('Content-Disposition', 'attachment; filename="chromatics_leads.xlsx"');
        res.send(buffer);
        return;
      }

      res.download(EXCEL_FILE_PATH, 'chromatics_leads.xlsx');
    } catch {
      res.status(500).json({ error: 'Failed to export Excel workbook.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CHROMATICS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
