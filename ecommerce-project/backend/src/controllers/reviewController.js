const Review = require('../models/Review');
const User = require('../models/User');

const reviewController = {
  getProductReviews: async (req, res, next) => {
    try {
      const reviews = await Review.findAll({
        where: { productId: req.params.productId },
        include: [{ model: User, attributes: ['id', 'name'] }],
        order: [['createdAt', 'DESC']]
      });
      return res.json(reviews);
    } catch (error) {
      next(error);
    }
  },

  createReview: async (req, res, next) => {
    try {
      const { productId, rating, comment } = req.body;

      if (!productId || !rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Valid productId and rating (1-5) are required.' });
      }

      // Check if user already reviewed this product
      const existingReview = await Review.findOne({
        where: { userId: req.user.id, productId }
      });

      if (existingReview) {
        return res.status(400).json({ error: 'You have already reviewed this product.' });
      }

      const review = await Review.create({
        userId: req.user.id,
        productId,
        rating,
        comment: comment || ''
      });

      return res.status(201).json({ message: 'Review submitted successfully.', review });
    } catch (error) {
      next(error);
    }
  },

  updateReview: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { rating, comment } = req.body;

      const review = await Review.findOne({
        where: { id, userId: req.user.id }
      });

      if (!review) {
        return res.status(404).json({ error: 'Review not found.' });
      }

      if (rating !== undefined) {
        if (rating < 1 || rating > 5) {
          return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
        }
        review.rating = rating;
      }
      if (comment !== undefined) review.comment = comment;

      await review.save();

      return res.json({ message: 'Review updated successfully.', review });
    } catch (error) {
      next(error);
    }
  },

  deleteReview: async (req, res, next) => {
    try {
      const { id } = req.params;
      const review = await Review.findOne({
        where: req.user.role === 'admin' ? { id } : { id, userId: req.user.id }
      });

      if (!review) {
        return res.status(404).json({ error: 'Review not found.' });
      }

      await review.destroy();
      return res.json({ message: 'Review deleted successfully.' });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = reviewController;
