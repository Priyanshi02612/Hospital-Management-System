const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    summary: { type: String, required: true },
    content: { type: String, required: true },
    featuredImage: { type: String, default: '' },
    authorName: { type: String, default: 'ZeeCare Editorial Board' },
    authorRole: { type: String, default: 'Medical Advisory Team' },
    readTimeMinutes: { type: Number, default: 5 },
    tags: { type: [String], default: [] },
    publishedAt: { type: Date, default: Date.now, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', ArticleSchema);
