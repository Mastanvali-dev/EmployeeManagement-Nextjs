import { connectDB } from "@/app/lib/db";
import Employee from "@/app/model/Employee";
import { NextResponse } from "next/server";

export async function GET(){
    await connectDB();
    const employees=await Employee.find();
    return NextResponse.json(employees);
}

export async function POST(request){
    await connectDB();
    const data=await request.json();

    const employee=await Employee.create(data);
    return NextResponse.json(employee);
}

export async function PUT(request){
    await connectDB();
    const data=await request.json();

    const updatedEmployee=await Employee.findByIdAndUpdate(
        data.id,
        data,
        {new:true}
    )
    return NextResponse.json(updatedEmployee);
}

export async function DELETE(request){
    await connectDB();
    const {id}=await request.json();

    await Employee.findByIdAndDelete(id);
    return NextResponse.json({message:"Deleted"});
}