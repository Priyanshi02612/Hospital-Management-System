const mongoose = require('mongoose');

const InsurancePartnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    logoUrl: { type: String, default: '' },
    description: { type: String, default: '' },
    coverageTypes: { type: [String], default: ['Cashless Hospitalization', 'OPD Reimbursement'] },
    helpline: { type: String, default: '' },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('InsurancePartner', InsurancePartnerSchema);
