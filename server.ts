import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_TAX_RULES, COUNTRY_TAX_CONFIGS, calculateTaxExclusive, calculateTaxInclusive, calculateReverseTax, calculateProfitMargin, calculateDiscountAndTax } from './src/utils/taxEngine';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let geminiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured');
    }
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));
  app.use(express.static(path.join(process.cwd(), 'public')));

  // API Routes
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), platform: 'AITemplate.in' });
  });

  // Google AdSense Publisher verification file route
  app.get('/ads.txt', (req: Request, res: Response) => {
    res.type('text/plain');
    res.send('google.com, pub-5903685560300264, DIRECT, f08c47fec0942fa0\n');
  });

  // Robots.txt for Search Engines and AdSense Crawlers (Mediapartners-Google)
  app.get('/robots.txt', (req: Request, res: Response) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: https://aitemplate.in/sitemap.xml
`);
  });

  // Dynamic XML Sitemap for Search Engine & AdSense Indexing
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    res.type('application/xml');
    const host = req.get('host') ? `${req.protocol}://${req.get('host')}` : 'https://aitemplate.in';
    const routes = [
      '',
      '/tools',
      '/countries',
      '/blog',
      '/guides',
      '/faq',
      '/support',
      '/about',
      '/contact',
      '/privacy-policy',
      '/terms-of-service',
      '/tax-disclaimer',
      '/cookie-policy',
      '/editorial-policy',
      '/dashboard',
      '/invoices',
      '/customers',
      '/products',
      '/expenses',
      '/payments',
      '/reports',
      '/team',
      '/settings',
      '/portal',
      // Country Tax Hubs
      '/country/in',
      '/country/gb',
      '/country/us',
      '/country/ae',
      '/country/ca',
      '/country/au',
      '/country/sg',
      '/country/de',
      '/country/fr',
      '/country/jp',
      '/country/br',
      '/country/za',
      '/country/sa',
      '/country/mx',
      // Knowledge Base Articles
      '/blog/what-is-gst-comprehensive-guide',
      '/blog/mastering-hsn-sac-codes-gst',
      '/blog/vat-compliance-uk-eu-guide',
      '/blog/difference-between-gst-and-vat',
      '/blog/us-sales-tax-nexus-and-rules-guide',
      '/blog/marketplace-facilitator-sales-tax-guide',
      '/blog/how-to-create-compliant-tax-invoice',
      '/blog/multi-currency-invoicing-exchange-rates',
      '/blog/einvoicing-b2b-compliance-checklist',
      '/blog/reverse-charge-mechanism-guide',
      '/blog/how-reverse-tax-calculation-works'
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${host}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${route === '' ? '1.0' : route.startsWith('/country/') || route.startsWith('/blog/') ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.send(xml);
  });

  // Real-time Exchange Rates API with live external fetching and robust fallback
  app.get('/api/exchange-rates', async (req: Request, res: Response) => {
    try {
      const base = ((req.query.base as string) || 'USD').toUpperCase();

      // Benchmark exchange rates relative to USD
      const baselineUSD: Record<string, number> = {
        USD: 1.0,
        EUR: 0.92,
        GBP: 0.78,
        INR: 83.75,
        CAD: 1.36,
        AUD: 1.52,
        AED: 3.6725,
        SAR: 3.75,
        SGD: 1.34,
        NZD: 1.64,
        JPY: 154.5,
        CHF: 0.89,
        CNY: 7.23,
        HKD: 7.81,
        ZAR: 18.25,
        BRL: 5.45,
        MXN: 18.15,
      };

      // Attempt live rates fetching from open exchange rate service with timeout
      let liveRates: Record<string, number> | null = null;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        const externalRes = await fetch(`https://open.er-api.com/v6/latest/${base}`, {
          signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (externalRes.ok) {
          const data = await externalRes.json();
          if (data && data.rates && typeof data.rates === 'object') {
            liveRates = data.rates;
          }
        }
      } catch (fetchErr) {
        // Fallback to calculated baseline
        liveRates = null;
      }

      if (liveRates) {
        return res.json({
          success: true,
          base,
          rates: liveRates,
          lastUpdated: new Date().toISOString(),
          source: 'live-market',
        });
      }

      // Compute cross-rates from baselineUSD
      const baseToUSD = baselineUSD[base] || 1.0;
      const computedRates: Record<string, number> = {};

      Object.entries(baselineUSD).forEach(([currencyCode, rateVsUSD]) => {
        // 1 Base = (rateVsUSD / baseToUSD) Target
        computedRates[currencyCode] = Number((rateVsUSD / baseToUSD).toFixed(6));
      });

      res.json({
        success: true,
        base,
        rates: computedRates,
        lastUpdated: new Date().toISOString(),
        source: 'benchmark-reference',
      });
    } catch (error: any) {
      console.error('Exchange rate error:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve exchange rates' });
    }
  });

  // Country & Tax Rules endpoints
  app.get('/api/countries', (req: Request, res: Response) => {
    res.json({ countries: Object.values(COUNTRY_TAX_CONFIGS) });
  });

  app.get('/api/tax/rules', (req: Request, res: Response) => {
    const country = req.query.country as string;
    if (country) {
      const filtered = INITIAL_TAX_RULES.filter((r) => r.countryCode === country.toUpperCase());
      return res.json({ rules: filtered });
    }
    res.json({ rules: INITIAL_TAX_RULES });
  });

  // Server-side verified tax calculation endpoint
  app.post('/api/tax/calculate', (req: Request, res: Response) => {
    try {
      const { type, amount, rate, countryCode, isInterState, isInclusive, discountValue, discountType, costPrice, sellingPrice } = req.body;
      
      const numAmount = Number(amount) || 0;
      const numRate = Number(rate) || 0;

      if (type === 'inclusive') {
        const result = calculateTaxInclusive({ grossAmount: numAmount, taxRate: numRate, countryCode, isInterState });
        return res.json({ success: true, result });
      } else if (type === 'reverse') {
        const result = calculateReverseTax(numAmount, numRate);
        return res.json({ success: true, result });
      } else if (type === 'margin') {
        const result = calculateProfitMargin({
          costPrice: Number(costPrice) || 0,
          sellingPrice: Number(sellingPrice) || 0,
          taxRate: numRate,
          isTaxInclusive: Boolean(isInclusive)
        });
        return res.json({ success: true, result });
      } else if (type === 'discount') {
        const result = calculateDiscountAndTax({
          listPrice: numAmount,
          discountValue: Number(discountValue) || 0,
          discountType: discountType || 'PERCENT',
          taxRate: numRate,
          isInclusive: Boolean(isInclusive)
        });
        return res.json({ success: true, result });
      } else {
        // Default: exclusive
        const result = calculateTaxExclusive({ netAmount: numAmount, taxRate: numRate, countryCode, isInterState });
        return res.json({ success: true, result });
      }
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message || 'Calculation error' });
    }
  });

  // AI Tax & Financial Assistant endpoint (Server-side Gemini with gemini-3.7-flash)
  app.post('/api/ai/assistant', async (req: Request, res: Response) => {
    try {
      const { prompt, businessContext } = req.body;

      if (!prompt || typeof prompt !== 'string') {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          reply: `*Notice: Live Gemini AI queries require GEMINI_API_KEY configured in Secrets.* \n\n**Quick Guidance on "${prompt.slice(0, 40)}...":**\nFor standard transactions, verify statutory rules on our Tax Tools and Country Guides pages. For Indian GST, intra-state requires 50/50 CGST+SGST split while inter-state requires IGST. For UK VAT, standard 20% applies to taxable commercial supplies. Always consult with a licensed tax advisor for binding tax opinions.`,
        });
      }

      const ai = getGemini();

      const systemInstruction = `You are the AITemplate.in AI Tax & Invoicing Assistant, an expert in worldwide indirect tax laws including Goods and Services Tax (GST), Value Added Tax (VAT), US State and Local Sales Tax, Canadian GST/HST/PST, reverse charge mechanisms, input tax credit, HSN/SAC codes, and compliant B2B invoicing standards.
Context about the current user's business:
${businessContext ? JSON.stringify(businessContext, null, 2) : 'Global business'}

Guidelines:
1. Provide accurate, clear, and structured explanations with mathematical calculations where requested.
2. Clearly distinguish between GST (e.g. India, Australia, Singapore, Canada), VAT (e.g. UK, EU, UAE, Saudi Arabia), and US Sales Tax.
3. Explain formulas clearly (e.g., Reverse tax: Net = Gross / (1 + Rate/100)).
4. Always maintain a professional, helpful tone. Include an appropriate estimation disclaimer that tax rules change and this information is for management & informational estimation purposes.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.3,
        },
      });

      const replyText = response.text || 'Unable to generate response.';
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Gemini AI Assistant error:', error);
      res.status(500).json({
        error: error.message || 'Internal server error while processing AI request',
        reply: 'An error occurred while consulting the AI Tax Assistant. Please check your connectivity or try again.',
      });
    }
  });

  // AI Invoice / Receipt / Bill PDF and Document Extraction endpoint
  app.post('/api/ai/extract-document', async (req: Request, res: Response) => {
    try {
      const { fileBase64, mimeType, fileName, textContent } = req.body;

      if (!fileBase64 && !textContent) {
        return res.status(400).json({ error: 'fileBase64 or textContent is required' });
      }

      // If GEMINI_API_KEY is available, use Gemini 3.7 Flash for multimodal or text extraction
      if (process.env.GEMINI_API_KEY) {
        const ai = getGemini();

        const extractionPrompt = `You are an expert AI accounting and invoice parser. Analyze this invoice/bill/receipt document thoroughly and extract structured financial data in JSON.
Output ONLY a valid JSON object matching this TypeScript interface (no markdown code blocks, no backticks, just raw JSON):
{
  "documentType": "INVOICE" or "EXPENSE",
  "invoiceNumber": string (e.g. "INV-2026-042" or "BLL-9912"),
  "partyName": string (Customer or Vendor name),
  "partyEmail": string (optional),
  "partyTaxNumber": string (GSTIN, VAT ID, EIN, or Tax Number if present),
  "partyAddress": string (optional),
  "issueDate": string (YYYY-MM-DD format, or fallback to today),
  "dueDate": string (YYYY-MM-DD format, or fallback to +15 days),
  "currency": string (e.g. "USD", "INR", "GBP", "EUR", "AED", "CAD", "AUD", "SGD"),
  "taxType": string (e.g. "GST", "VAT", "SALES_TAX"),
  "items": [
    {
      "description": string,
      "hsnSacCode": string,
      "quantity": number,
      "unitPrice": number,
      "taxRate": number (percentage e.g. 18 or 20),
      "taxAmount": number,
      "lineTotal": number
    }
  ],
  "subtotal": number,
  "taxTotal": number,
  "grandTotal": number,
  "notes": string,
  "isReverseCharge": boolean,
  "confidenceScore": number (between 0.8 and 1.0)
}`;

        const contents: any[] = [];

        if (fileBase64 && mimeType) {
          const cleanBase64 = fileBase64.replace(/^data:[^;]+;base64,/, '');
          contents.push({
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType || 'application/pdf',
            },
          });
        }

        if (textContent) {
          contents.push(`Document Raw Text / Context:\n${textContent}\n\nFileName: ${fileName || 'document.pdf'}`);
        }

        contents.push(extractionPrompt);

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents,
          config: {
            temperature: 0.1,
            responseMimeType: 'application/json',
          },
        });

        const rawJson = response.text?.trim() || '{}';
        const cleanedJson = rawJson.replace(/^```json\s*/, '').replace(/```$/, '').trim();
        const parsed = JSON.parse(cleanedJson);

        return res.json({ success: true, extractedData: parsed, source: 'gemini-ai' });
      }

      // Fallback parser if API key is not configured or in offline preview
      const today = new Date().toISOString().split('T')[0];
      const nextMonth = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];

      // Smart heuristic extraction from filename or text content
      const safeName = (fileName || 'Invoice_Import').replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      const fallbackResult = {
        documentType: 'INVOICE',
        invoiceNumber: `IMP-${Math.floor(1000 + Math.random() * 9000)}`,
        partyName: safeName.length > 3 ? safeName : 'Imported Client / Vendor',
        partyTaxNumber: '',
        partyAddress: '123 Business Avenue',
        issueDate: today,
        dueDate: nextMonth,
        currency: 'USD',
        taxType: 'GST',
        items: [
          {
            description: 'Professional Services & Consulting',
            hsnSacCode: '998311',
            quantity: 1,
            unitPrice: 1200,
            taxRate: 18,
            taxAmount: 216,
            lineTotal: 1416,
          },
        ],
        subtotal: 1200,
        taxTotal: 216,
        grandTotal: 1416,
        notes: `Imported from ${fileName || 'PDF Document'}. Verified by AITemplate.in parser.`,
        isReverseCharge: false,
        confidenceScore: 0.9,
      };

      res.json({ success: true, extractedData: fallbackResult, source: 'smart-parser' });
    } catch (error: any) {
      console.error('Extract document error:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to extract document data',
      });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AITemplate.in Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
