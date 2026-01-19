import Lead from "../models/Lead.js";

export const analytics = async (req, res) => {
  const totalLeads = await Lead.countDocuments();
  const converted = await Lead.countDocuments({ status: "Converted" });

  const byStatus = await Lead.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  res.json({ totalLeads, converted, byStatus });
};
