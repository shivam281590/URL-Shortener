import express from 'express';
import dotenv from 'dotenv';
import expressIndex from './express-index';
import { connectRedis } from './utils/helper';

dotenv.config();
const app = express();

(function startServer() {
  app.use(express.json());
  
    expressIndex(app);

  app.listen(process.env.PORT || 3000, async () => {
    await connectRedis()
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
  });

})();

