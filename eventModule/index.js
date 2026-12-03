import event from "events";

const emitter = new event();
emitter.on("add", (args) => {
  console.log(
    `My name is ${args.username} and Age is ${args.age} Studying ${args.course}`,
  );
});

// emitter.emit("add", {username:"tarun",age:20,course:"bca"});



const data = new event();
data.once("Login", () => {
  console.log("User Logged In");
});

data.emit("Login");
data.emit("Login");
