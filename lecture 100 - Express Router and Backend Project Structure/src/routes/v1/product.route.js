import express from "express"
const router=express.Router();

router.get("/users", (req, res) => {
  res.status(200).json({
    data: {
      name: "apple",
      price: 3432,
    },
  });
});

export default router;