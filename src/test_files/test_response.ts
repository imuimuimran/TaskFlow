const reply = {
  success: true,
  message: "User created successfully",
  data: { id: 3, name: "John" },
  error: undefined,
};

console.log("object:", reply);
console.log("JSON:", JSON.stringify(reply));
