const cors = require("cors");
 

const corsHandler = cors({
  origin: ["C:/Users/HP/Desktop/test", "https://amazon.in"], //customize the allowed origins as per your requirements
  methods: ["GET", "POST", "PUT", "DELETE"] //customize the allowed methods as per your requirements
});

module.exports = corsHandler;