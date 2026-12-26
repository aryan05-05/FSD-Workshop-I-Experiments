use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "ECE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "ECE"
})
db.students.find()
show dbs
show collections