This project was created with [Create New App](https://github.com/qodesmith/create-new-app).
1.GET /api/leads

Supports:

Search

Filter

Sort

Pagination

Query Params
?search=john
&status=Converted
&sort=createdAt
&order=desc
&page=1
&limit=20
GET /api/leads/:id
export const getLeadById = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  res.json(lead);
};
//Analytics API (Required)
2.GET /api/analytics

export const getAnalytics = async (req, res) => {
  const totalLeads = await Lead.countDocuments();
  const converted = await Lead.countDocuments({ status: "Converted" });

  const byStatus = await Lead.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  res.json({
    totalLeads,
    converted,
    byStatus
  });
};
3.Lead Details Page
/leads/:id
System Overview

Architecture

Frontend (React / Next.js)
        |
        |  REST APIs
        v
Backend (Node.js + Express)
        |
        |  Mongoose ODM
        v
MongoDB Atlas (Free Tier)


Core Capabilities

Authentication (basic login)

Lead CRUD (read-focused)

Server-side:

Search

Filters

Sorting

Pagination

Analytics

Deployed on free hosting
Tech Stack (Recommended)
Layer	Choice	Reason
Frontend	React + Vite OR Next.js	Fast, popular, free hosting
Backend	Node.js + Express	Simple REST APIs
Database	MongoDB Atlas (M0)	Free tier
ORM	Mongoose	Schema + query control
Hosting (FE)	Vercel / Netlify	Free
Hosting (BE)	Render / Railway	Free
Auth	Simple email/password (JWT optional)	Requirement allows basic auth