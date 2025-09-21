let exp = require("express");
let router = require("./Routers/coursesRouters");

let app = exp();
app.use(exp.json());

app.use("/api/courses", router);

app.listen(3000, () => {
  console.log("server is start");
});
