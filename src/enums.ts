import express from "express"
const app = express();

// Most useful usecase for enum
enum ResponseStatus {
    Success = 200,
    NotFound = 404,
    Error = 500
}

app.get("/", (req, res) => {
    if(!req.query.userId) {
        res.status(ResponseStatus.Error).json({
            message: "Not found",
        });
    }
    res.status(ResponseStatus.Success).json({
        message: "Success",
    });
})

// type KeyInput = "up" | "down" | "left" | "right";

// its not always that enum values start from 0 we can enforce the start value (say > 0) then the next value 
// start from prevvalue + 1,

enum Direction {
    Up = "Up",
    Down = "Down",
    Left = "Left",
    Right = "Right",
}

function dosomething(keyPressed: Direction) {
    // do something
    if(keyPressed == Direction.Up) {
        console.log("Direction choosen is Up");
    }
}

dosomething(Direction.Up);
dosomething(Direction.Down);
dosomething(Direction.Left);
console.log(Direction.Up);
console.log(Direction.Down);
