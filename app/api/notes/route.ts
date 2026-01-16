import { connectDB } from "@/lib/mongodb";
import notes from "@/models/notes";
import { NextResponse, NextRequest } from "next/server";

//steps to resolve add note api
export async function POST(req:NextRequest) {
    try{
        await connectDB()
    const body = await req.json()
    const newNote = await notes.create(body)
    console.log(newNote)

    return NextResponse.json(newNote,{status:201})
    }catch(err){
        console.log(err);
         return NextResponse.json(err,{status:500})
    }
    
    
}


export async function GET() {
    try{
        await connectDB()
    
    const allNotes = await notes.find()
    console.log(allNotes)

    return NextResponse.json(allNotes,{status:201})
    }catch(err){
        console.log(err);
         return NextResponse.json(err,{status:500})
    }
    
    
}