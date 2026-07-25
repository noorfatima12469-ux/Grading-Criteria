document.getElementById('checkBtn').addEventListener('click', function() {
    const marksInput = document.getElementById('studentMarks').value;
    const resultBox = document.getElementById('resultBox');

    if (marksInput === '' || marksInput < 0 || marksInput > 100) {
        resultBox.className = 'fail';
        resultBox.style.display = 'block';
        resultBox.innerText = 'Please enter valid marks (0-100)';
        return;
    }

    const marks = Number(marksInput);
    let grade = '';
    let isPassed = true;

    if (marks >= 80) grade = 'A+';
    else if (marks >= 70) grade = 'A';
    else if (marks >= 60) grade = 'B';
    else if (marks >= 50) grade = 'C';
    else {
        grade = 'F';
        isPassed = false;
    }

    resultBox.style.display = 'block';
    if (isPassed) {
        resultBox.className = 'pass';
        resultBox.innerHTML = `Result: PASSED!<br>Grade: ${grade}`;
    } else {
        resultBox.className = 'fail';
        resultBox.innerHTML = `Result: FAILED!<br>Grade: ${grade}`;
    }
});
