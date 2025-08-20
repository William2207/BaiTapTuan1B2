import express from 'express';

let configViewEngine = (app) => {
    app.use(express.json());
    app.set('view engine', 'ejs');
    app.set('views', './views');
}

module.exports = configViewEngine;