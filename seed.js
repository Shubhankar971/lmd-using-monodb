import mongoose from "mongoose";
import faker from "faker";
import Lead from "./models/Lead.js";

await mongoose.connect(process.env.MONGO_URI);

const statuses = ["New", "Contacted", "Qualified", "Converted", "Lost"];
const sources = ["Website", "Ads", "Referral", "Cold Call"];

const leads = Array.from({ length: 500 }).map(() => ({
  name: faker.name.findName(),
  email: faker.internet.email(),
  phone: faker.phone.phoneNumber(),
  source: faker.random.arrayElement(sources),
  status: faker.random.arrayElement(statuses),
  assignedTo: faker.name.firstName()
}));

await Lead.insertMany(leads);
console.log("Leads seeded");
process.exit();
