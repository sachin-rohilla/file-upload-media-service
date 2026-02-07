import app from "./app";

const PORT = process.env.PORT;

if (!PORT) {
  console.error("❌ PORT is not defined");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`🟢 Server is running on port ${PORT}`);
});
