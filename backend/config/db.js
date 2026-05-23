// import mongoose from "mongoose";

// export const  connectDB = async () =>{

//     await mongoose.connect('{ Add your mongodb URI Here }/food-del').then(()=>console.log("DB Connected"));
   
// }


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
