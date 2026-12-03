import crypto from "crypto";

// const bytes = crypto.randomBytes(8).toString("hex");
// console.log("Bytes", bytes);

const hash = crypto.createHash("sha256").update("tarun").digest("hex");

// const result1 = hash.digest("utf8");
// const result2 = hash.digest("utf-8");
// const result2 = hash.digest("ascii");
// const result2 = hash.digest("base64");
// const result2 = hash.digest("binary");

// console.log("hex", hash);
// console.log("Utf8", result1);
// console.log("Ascii", result2);
// console.log("base64", result2);
// console.log("binary", result2);
// const oneLiner = crypto.hash("sha256","tarun")
// console.log("oneLiner",oneLiner);

// const hash512 = crypto.hash("sha512","IGNOU BCA")
// console.log("Hash512", hash512 );

// const id = crypto.randomUUID();
// console.log("ID", id);

// const randomNumber = crypto.randomInt(1, 101);
// console.log(randomNumber);

const password = "mypassword";
const salt = crypto.randomBytes(8).toString("hex");
console.log("salt", salt);

const data = crypto.scrypt(password, salt, 32, (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log(data.toString("hex"));
  }
});

