import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { initDb, dbMode } from './db.js';
import routes from './routes.js';
import { lessons } from './content/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));

export async function createApp() {
  await initDb();
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '200kb' }));
  app.get('/api/health', (_req, res) => res.json({ ok: true, db: dbMode, lessons: lessons.length }));
  app.use('/api', routes);
  app.use('/api', (_req, res) => res.status(404).json({ error: 'Không tìm thấy API.' }));

  // Phục vụ giao diện đã build (chế độ production)
  const dist = path.resolve(here, '../../client/dist');
  if (fs.existsSync(dist)) {
    app.use(express.static(dist));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'Lỗi máy chủ. Vui lòng thử lại.' });
  });
  return app;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 4000;
  createApp().then((app) => {
    app.listen(port, () => {
      console.log(`✔ ENGLISH MASTER server chạy tại http://localhost:${port}`);
      console.log(`  Cơ sở dữ liệu: ${dbMode}`);
      console.log(`  Số bài học: ${lessons.length}`);
    });
  }).catch((e) => { console.error('Không khởi động được server:', e); process.exit(1); });
}
