import { prisma } from "../lib/prisma.ts";
const now=new Date();
try {
    const leases=await prisma.usageLease.deleteMany({where:{expiresAt:{lt:now}}});
    const buckets=await prisma.usageBucket.deleteMany({where:{expiresAt:{lt:new Date(now.getTime()-7*86400000)}}});
    console.log(JSON.stringify({expiredLeases:leases.count,oldBuckets:buckets.count}));
} finally {await prisma.$disconnect();}
