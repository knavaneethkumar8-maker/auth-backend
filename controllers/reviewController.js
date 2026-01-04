const Review = require('../model/Review');


const getAllReviews = async (req, res) => {
  try {
    const reviewsData = await Review.find();
    res.status(200).json({"message" : "successfully loaded reviews", reviewsData});

  }catch (err) {
    console.log(err);
    res.status(500).json({err});
  }
}


const addNewReview = async (req, res) => {
  const {email, username, rating, feedback} = req.body;
  if(!email || !rating) {
    return res.status(400).json({"message" : "Mail and rating are required"});
  }

  const newReview = await Review.create({
    email,
    username,
    rating,
    feedback
  });

  res.status(200).json({"message" : "successfuly added new review", newReview});
}


const updateReview = async (req, res) => {
  const {id, rating, feedback} = req.body;
  if(!id) {
    return res.status(400).json({"message" : "review id required"});
  }
  if(!(rating || feedback)) {
    return res.status(400).json({"message" : "rating or(both) feedback required"});
  }

  try {
    const foundReview = await Review.findOne({_id : id});
    if(!foundReview) {
      return res.status(404).json({"message" : "No review found"})
    }

    if(rating) foundReview.rating = rating;
    if(feedback) foundReview.feedback = feedback;

    await foundReview.save();

    res.status(200).json({"message " : "review updated", foundReview});

  } catch(err) {
    console.log(err);
    res.status(500).json({err});
  }
  
}

const getReview = async (req, res) => {
  const id = req.params.id;
  if(!id) return res.status(400).json({"message" : "review id required"});
  try{
    const foundReview = await Review.findOne({_id : id});
    if(!foundReview) return res.status(404).json({"message" : "review not found"});

    res.status(200).json({"message" : "successfully loaded review ", foundReview});
  }catch(err) {
    return res.status(500).json({err});
  }
}

const deleteReview = async (req, res) => {
  const {id} = req.body;
  if(!id) return res.status(400).json({"message" : "review id required"});
  try{
    const delReview = await Review.findByIdAndDelete(id);
    res.status(200).json({"message" : "successfully deleted the review ", delReview});
  }catch(err) {
    return res.sendStatus(500);
  }
}



module.exports = {getAllReviews, updateReview, addNewReview,getReview, deleteReview}