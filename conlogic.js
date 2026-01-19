export const getLeads = async (req, res) => {
  const { search, status, sort = "createdAt", order = "desc", page = 1, limit = 20 } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { name: new RegExp(search, "i") },
      { email: new RegExp(search, "i") }
    ];
  }

  if (status) query.status = status;

  const leads = await Lead.find(query)
    .sort({ [sort]: order === "asc" ? 1 : -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Lead.countDocuments(query);

  res.json({
    data: leads,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / limit)
  });
};
