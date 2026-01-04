const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const reviewSchema = new Schema ({
  email : {
    type : String,
    required : true
  },
  username : String,
  rating : {
    type : Number,
    required : true
  },
  feedback : String

});


module.exports = mongoose.model('Review', reviewSchema);