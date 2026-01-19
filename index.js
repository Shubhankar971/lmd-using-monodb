LeadSchema.index({ name: 1, email: 1 });
LeadSchema.index({ status: 1 });
LeadSchema.index({ createdAt: -1 });
