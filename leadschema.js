const LeadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  source: String,        // Website, Ads, Referral
  status: String,        // New, Contacted, Qualified, Converted, Lost
  assignedTo: String,
  createdAt: { type: Date, default: Date.now }
});
