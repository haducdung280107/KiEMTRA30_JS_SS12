let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Văn D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];
function lisyenStudent(list) {
    return list
        .filter(student => student.gender === "Nữ")
        .sort((student1, student2) => student1.score - student2.score);
}
function lastStudent(list) {
    return list
        .filter(student => student.score >= 5)
        .map(student => student.name);
}
function creasStudent(list) {
    let maleStudents = list.filter(student => student.gender === "Nam");
    if (maleStudents.length === 0) 
    return 0;
    return maleStudents.reduce((sum, student) => sum + student.score, 0) / maleStudents.length;
}

let exceStudent = lisyenStudent(students);
let docStudent = lastStudent(students);
let poinStudent = creasStudent(students);

console.log(exceStudent);
console.log(docStudent);
console.log(poinStudent);