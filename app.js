const API_URL = 'http://127.0.0.1:5000/students';

function fetchStudents() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById('student-list');
            list.innerHTML = '';
            data.forEach(student => {
                const div = document.createElement('div');
                div.className = 'student-card';
                div.innerHTML = `ID: ${student.id} | Name: ${student.name} | Math: ${student.math} | Science: ${student.science}`;
                list.appendChild(div);
            });
        });
}

function addStudent() {
    const name = document.getElementById('name').value;
    const math = document.getElementById('math').value;
    const science = document.getElementById('science').value;

    fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, math, science})
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        fetchStudents();
    });
}

fetchStudents();