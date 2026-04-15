require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const {Pool} = require('pg')
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
})

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

const auth = (req, res, next) => {
    const token = req.headers.authorization;
    if(!token) return res.status(401).send('No token provided');
    try{
        const decodedToken = jwt.verify(token, JWT_SECRET);
        req.user = decodedToken;
        next();
    }catch(err){
        res.status(401).send('invalid token');
    }
}

