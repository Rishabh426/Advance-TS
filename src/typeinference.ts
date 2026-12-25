import express from "express";
import { z } from "zod";

const app = express();

const userProfileSchema = z.object({
    name: z.string().min(1, { message: "Name cannot be empty" } ),
    email: z.string().email( {message: "Invalid email format"} ),
    age: z.number().min(18, { message: "Age should be > 18"} ).optional(),
})

export type finalUserSchema = z.infer<typeof userProfileSchema>;

app.put("/user", (req, res) => {
    const { success } = userProfileSchema.safeParse(req.body);
    const updateBody: finalUserSchema = req.body;

    if(!success) {
        res.status(411).json({});
        return;
    }
    // update the database here
    res.json({
        message: "User updated",
    })
})
