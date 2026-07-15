const students = ['Ahmed', 'Omar', 'Khaled', 'Abbas', 'Tamer', 'Said', 'Amr']


const stud = document.getElementById('stud');
stud.innerHTML = students;


const result = document.getElementById('result');

const search_btn = document.querySelector('.container button');
const user_input_field = document.querySelector('.container input');


search_btn.addEventListener('click', function(){

    if (user_input_field.value == '') {
        alert('Please input field with student name!!');
    } else {
        let isFound = false;
        for (let student of students) {
            if (student.toUpperCase() == user_input_field.value.toUpperCase()) {
                isFound = true;
                break;
            } else {
                isFound = false;
            }
        }

        if (isFound) {
            document.getElementById('result').innerText = user_input_field.value + " is found";
        } else {
            document.getElementById('result').innerText = user_input_field.value + " is NOT found";
        }

    }

});
