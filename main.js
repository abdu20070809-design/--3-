

const btn = document.querySelector('#btn1')
const inputUser = document.querySelector('#input1')
const inputNumber = document.querySelector('#inputNumber')
const addUser = document.querySelector('#adduser')
const addAll = document.querySelector('#addall')
const addUl = document.querySelector('#addstudents')
const clock = document.querySelector('#clock');
const nfEl = document.querySelector('#notification');
const inputAdd = document.querySelector('#inputadd');
const sort = document.querySelector('#sortSelect');


let students = [
{ id: 1, name: "Алина", score: 95 },
{ id: 2, name: "Бекзат", score: 72 },
{ id: 3, name: "Даниэль", score: 48 }
];




function createIdGenerator(){
    let count = 3;
    return function(){
        count++
        return count
    }
}

const generateId = createIdGenerator()

function studentSort(list){
    addUl.innerHTML = '';
list.forEach(student => {
    const li = document.createElement('li');

    let statusText = 'Зачёт';
    let statusClass = 'pass';

    if (student.score >= 85) {
      statusText = 'Отлично';
      statusClass = 'excellent';
    } else if (student.score < 50) {
      statusText = 'Не зачёт';
      statusClass = 'fail';
    }

    li.innerHTML =  `
      <div>
        <strong>${student.name}</strong> — ${student.score}/100
        <span class="status ${statusClass}">${statusText}</span>
      </div>`
    ;

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Удалить';
    delBtn.className = 'delete-btn';

    delBtn.addEventListener('click', () => {
      students = students.filter(s => s.id !== student.id);
      studentSort(students);
    });

    li.appendChild(delBtn);
    addUl.appendChild(li);
  });

    addUser.textContent = students.length;
    if(students.length === 0){
        addAll.textContent = '0.0';
    } else {
        const total = students.reduce((sum, s) => sum + s.score, 0);
        addAll.textContent = (total / students.length).toFixed(1)
    }

}

studentSort(students)

btn.addEventListener('click', () => {
  const name = inputUser.value.trim();
  const score = Number(inputNumber.value);

  if (name === '' || inputNumber.value === '' ||  score < 0 || score > 100) {
    alert('Введите имя и балл от 0 до 100!');
    return;
  }

  students.push({
    id: generateId(),
    name: name,
    score: score
  });

  studentSort(students);

  inputUser.value = '';
  inputNumber.value = '';

  nfEl.style.display = 'block';
  setTimeout(() => {
    nfEl.style.display = 'none';
  }, 3000);
});

// console.log(generateId());
// console.log(generateId());
// console.log(generateId());


const scores = [95, 72, 48, 85];

function sumScores(arr, index = 0) {
   if(index >= arr.length){
    return 0
   }

 return arr[index] + sumScores(arr, index + 1)

}

// console.log(sumScores(scores)); // 300

function updateView() {
  const query = inputAdd.value.toLowerCase().trim();
  
  let filtered = students.filter(s => s.name.toLowerCase().includes(query));

  if (sort.value === 'desc') {
    filtered = [...filtered].sort((a, b) => b.score - a.score);
  } else if (sort.value === 'asc') {
    filtered = [...filtered].sort((a, b) => a.score - b.score);
  }

  studentSort(filtered);
}

inputAdd.addEventListener('input', updateView);
sort.addEventListener('change', updateView);

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleString('ru-RU');
}

updateClock(); 
setInterval(updateClock, 1000); 





