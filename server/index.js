import dotenv from 'dotenv';
dotenv.config();// Load environment variables from .env file

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
// Simple request logger for debugging (should run before routes)
app.use((req, res, next) => {
  console.log('Req:', req.method, req.path);
  next();
});
app.use('/api', userRoutes);

// Temporary hardcoded values for testing
const PORT = process.env.PORT || 1000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/merncrud';

console.log('PORT:', PORT);
console.log('MONGO_URL:', MONGO_URL);

// MongoDB Connection
mongoose.connect(MONGO_URL)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      // Log registered routes for debugging (defensive)
      try {
        const routes = [];
        if (userRoutes && Array.isArray(userRoutes.stack)) {
          userRoutes.stack.forEach((layer) => {
            if (!layer) return;
            if (layer.route && layer.route.path) {
              const methods = Object.keys(layer.route.methods).join(',').toUpperCase();
              routes.push(`${methods} /api${layer.route.path}`);
            }
          });
        }
        console.log('Registered routes (router):', routes);
      } catch (err) {
        console.log('Route logging failed:', err.message || err);
      }
    });
  })
  .catch((error) => {
    console.log('❌ Error connecting to MongoDB:', error);
  });


  //body parser is the middleware that parses the incoming request body and makes it available in req.body
  //dotenv is a module that loads environment variables from a .env file into process.env
  //express is a web framework for Node.js that allows us to create a server and handle routes
  //mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js that provides a schema-based solution to model our application data.
  //first we initialize our server-npm init -y, then npm i body-parser, then npm i dotenv, then npm i express, then npm i mongoose, then we create a .env file and add our environment variables, then we create an index.js file and add our server code, then we run the server using node index.js.