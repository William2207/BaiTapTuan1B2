import {Sequelize} from 'sequelize';

const sequelize = new Sequelize('dev_db','postgres','hongphuc', {
  dialect: 'postgres',
  host: 'localhost',
  logging: false,
});

let connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection to the database has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};
module.exports = connectDB;