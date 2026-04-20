const mongoose = require('mongoose');
const initdata = require('./data.js');
const User = require('../models/listing.js');

const Mon_url = 'mongodb://127.0.0.1:27017/Bank';

main()
    .then(() => {
        console.log("Connected to MongooseDB");
    })
    .catch((err) => {
        console.log(err);
    })



async function main() {
    await mongoose.connect(Mon_url);
}

const initData = async () => {
    await User.deleteMany({});
    await User.insertMany(initdata.data);
    console.log("Data Imported Successfully");
}

initData();