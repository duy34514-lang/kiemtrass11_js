let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];
let newStudent = students.filter( p => p.score >= 8 ).map( p => p.name) ;
console.log("học sinh giỏi là", newStudent);


let num = students.some( p => p.score < 4 );
if (num) {
    console.log("co hoc sinh duoi 4.0");  
} else {
    console.log("khong co hoc sinh dưới 4.0 ");
    
}
let studentLabels = students.map( p => `[${p.name}] - điểm[${p.score}]`) ;
console.log(studentLabels);
