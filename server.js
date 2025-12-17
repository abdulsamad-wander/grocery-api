import express from "express";

const app = express();
const port =  8000;

app.use(express.json());


app.use("/user", userRouter);

app.listen(port, () => {
    connectDb();
    console.log(`app is listening at ${port}`);
});
