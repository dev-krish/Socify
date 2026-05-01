import mongoose from "mongoose";

type ConnectedObject={
    isConnected?:number
}

const connection:ConnectedObject={}


async function dbConnect():Promise<void>{
    if (connection.isConnected){
        console.log("Already connected to database")
        return
    }
    else{
        try {
            const db = await mongoose.connect(process.env.MONGODB_URI || "",{})
            console.log(db)
            connection.isConnected=db.connections[0].readyState
            console.log("DB CONNECTED SUCCESSFULLY !!");
        } catch (error) {
            console.log("DB CONNECTION FAILED !!",error)
            process.exit(1)
        }
    }
}

export default dbConnect;