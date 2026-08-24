import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";
const COOKIE="taskflow_session";
export async function createSession(userId:string){const id=randomBytes(32).toString("hex"),expiresAt=new Date(Date.now()+14*86400000);await prisma.session.create({data:{id,userId,expiresAt}});(await cookies()).set(COOKIE,id,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",expires:expiresAt,path:"/"});}
export async function currentUser(){const id=(await cookies()).get(COOKIE)?.value;if(!id)return null;const s=await prisma.session.findUnique({where:{id},include:{user:{include:{trial:true}}}});if(!s||s.expiresAt<new Date()){if(s)await prisma.session.delete({where:{id}});return null}return s.user;}
export async function requireUser(){const u=await currentUser();if(!u)throw new Error("UNAUTHORIZED");return u;}
export async function destroySession(){const id=(await cookies()).get(COOKIE)?.value;if(id)await prisma.session.deleteMany({where:{id}});(await cookies()).delete(COOKIE);}
