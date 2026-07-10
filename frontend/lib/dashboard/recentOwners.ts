import { prisma } from "@/lib/prisma";
 export async function getRecentOwners() 
 { return prisma.user.findMany({ 
    where: { 
        role: "OWNER", 
    }, 
    include: { businesses: true, 

    }, 
    orderBy: { 
        createdAt: "desc", 
    }, 
    take: 5, 
}); 
}