// Sample data for tabulation

const students = [

  { roll: 1, name: "Arun", maths: 78, science: 85, english: 74 },

  { roll: 2, name: "Divya", maths: 92, science: 88, english: 95 },

  { roll: 3, name: "Kiran", maths: 65, science: 70, english: 60 },

  { roll: 4, name: "Meena", maths: 88, science: 76, english: 80 }

];

// Get table body

const tableBody = document.querySelector("#marksTable tbody");

// Insert rows dynamically

students.forEach(student => {

  const total = student.maths + student.science + student.english;

  const row = `

    <tr>

      <td>${student.roll}</td>

      <td>${student.name}</td>

      <td>${student.maths}</td>

      <td>${student.science}</td>

      <td>${student.english}</td>

      <td><b>${total}</b></td>

    </tr>

  `;

  tableBody.innerHTML += row;

});