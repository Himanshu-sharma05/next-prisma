import { auth } from "@/auth";
import {prisma} from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request:Request){
        const session = await auth();
        if(!session?.user || !session.user.id){
            return NextResponse.redirect(new URL("/auth/signin",request.url));
        }

        try {
            const data = await request.json();

            const job = await prisma.job.create({
                data: {
                    ...data,
                    postedById:session.user.id
                },
            })
            return NextResponse.json(job);

        } catch (error) {
            console.log("Error creating the job",error);
            return new NextResponse("internal server error",{status:500});
        }

}

export async function GET(request:Request){
    try {
        const data = await prisma.job.findMany({
            orderBy:{
                postedAt:'desc'
            }
        })
    } catch (error) {
        console.log("Internal server Error",error);
        return new NextResponse("internal server Error",{status:500});
    }
}