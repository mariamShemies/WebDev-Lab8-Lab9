import express from "express";
import databaseConnect from "./database.js";
import router from "./router.js";

databaseConnect();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/courses", router);

app.listen(PORT, () => {
 console.log(`Server running at http://localhost:${PORT}`);
});