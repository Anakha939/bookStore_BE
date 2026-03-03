//

const mongoose = require("mongoose");

mongoose
  .connect(process.env.connectionString)
  .then(() => {
    console.log("successfully connect to mongoDB");
  })
  .catch((error) => console.log(error));
