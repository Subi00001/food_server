import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://subisubiksha196_db_user:FoodApp@cluster0.sxfzyt0.mongodb.net/?appName=Cluster0"
    )
    .then(() => console.log('DB Connected'));
};
