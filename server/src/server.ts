import express from 'express';
import fileUpload from 'express-fileupload';
import * as mongoose from 'mongoose';
import cors from 'cors';
// const bodyParser = require('body-parser');
import bodyParser from 'body-parser';
import route from './app/routes';
import db from './config/db';
const app = express();
const port = 8000;
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(fileUpload({
    limits: { fileSize: 8 * 1024 * 1024 },
}));
app.use('/static', express.static('objects'));
app.use(cors());

mongoose.connect(
    db.url,
    {
        useNewUrlParser: true,
    },
    async (err: any) => {
        if (err) {
            throw err;
        }
        // await init();
        // appService.initDB();
        route(app);
        app.listen(port, () => {
            //
        });
    },
);
