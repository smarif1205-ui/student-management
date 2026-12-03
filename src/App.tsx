import { useState } from "react";

interface Student {
id: number;
name: string;
course: string;
}

function App() {
const [name, setName] = useState("");
const [course, setCourse] = useState("AWS");
const [students, setStudents] = useState<Student[]>([]);

function addStudent() {
if (!name.trim()) {
alert("Please enter student name");
return;
}

setStudents([

...students,
{
id: Date.now(),
name,
course
}
]);

setName("");
}

return (
<div style={{
padding: "30px",
fontFamily: "Arial"
}}>
<h1>AWS Student Management System</h1>

<h2>Add Student</h2>

<input
placeholder="Student Name"
value={name}
onChange={(e) => setName(e.target.value)}
/>

<select
value={course}
onChange={(e) => setCourse(e.target.value)}

>
<option>AWS</option>
<option>Azure</option>
<option>Python</option>
<option>React</option>
</select>

<button onClick={addStudent}>
Add Student
</button>

<h2>Student List</h2>

{students.map((student) => (
<div key={student.id}>
{student.name} - {student.course}
</div>
))}
</div>
);
}

export default App;
