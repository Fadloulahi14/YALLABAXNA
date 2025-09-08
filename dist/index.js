import express from "express";
import UserRoute from "./routes/UserRoute.js";
const app = express();
const port = 3000;
app.use(express.json());
app.use('/users', UserRoute);
app.listen(port, () => {
    console.log('fini');
});
//# sourceMappingURL=index.js.map