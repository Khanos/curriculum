import express from 'express';
import serveStatic from 'serve-static';
import history from 'connect-history-api-fallback';
import path from 'node:path';

const port = process.env.PORT || 80;
const host = process.env.HOST || 'epilef-curriculum.herokuapp.com';

const app = express();

app.use(history());
app.use(serveStatic(path.join(import.meta.dirname, 'dist/spa')));
app.listen(port, (error) => {
  if (error) throw error;
  console.log('The app is running...');
  console.log(`http://${host}:${port}`);
});
export default app;
