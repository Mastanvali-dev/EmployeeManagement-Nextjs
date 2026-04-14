import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema(
    {
        name: String,
        email:String,
        position:String,
        salary:Number,
    },{timestamps:true}
);

export default mongoose.models.Employee || 
mongoose.model("Employee",EmployeeSchema);