use studentDB

// 1. Create: Insert 5 student records
db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Anaya", age: 19, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
])

// 2. Read: Find all students and students older than 20
db.students.find()
db.students.find({ age: { $gt: 20 } })

// 3. Update: Change Diya's age using $set and verify
db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } })
db.students.findOne({ rollNo: "CSE102" })

// 4. Delete: Remove one student and verify remaining records
db.students.deleteOne({ rollNo: "CSE104" })
db.students.find()