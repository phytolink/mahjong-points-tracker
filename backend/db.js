// One PrismaClient (and so one connection pool) shared by every route module.
// Each `new PrismaClient()` opens its own pool, so per-file clients multiplied
// the Postgres connections this process holds.
const { PrismaClient } = require('@prisma/client');

module.exports = new PrismaClient();
