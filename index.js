const express = require("express");
const User = require("./models/user.model.js");

const app = express();

//To accept data from the body
app.use(express.json());

app.post("/api/users/bulk-create", async (req, res) => {
  const users = req.body;

  //   if (!fullName || !email || !password) {
  //     return res.status(400).json({ msg: "All fields are requried" });
  //   }

  try {
    const user = await User.insertMany({
      users,
    });

    return res.status(200).json({ msg: "Users created successfully" });
  } catch (error) {
    console.log("Error ", error);
    return res.status(500).json({ msg: "Error while creating the users" });
  }
});

app.put("/api/users/bulk-update", async (req, res) => {
  const usersInfoUpdate = req.body;

  try {
    await User.bulkWrite({ usersInfoUpdate });

    return res.status(200).json({ msg: "Users Information updated" });
  } catch (error) {
    return res
      .status(500)
      .json({ msg: "Error while updating the users information" });
  }
});

app.listen(3000, (req, res) => {
  console.log("Server is listing on port 3000");
});
