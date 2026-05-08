// Assuming file list is dynamic and handled by PHP to load available files
window.onload = function() {
    fetchFiles();
}

function fetchFiles() {
    fetch('list_files.php') // Assuming a PHP script returns a list of files in the "uploads" directory
        .then(response => response.json())
        .then(files => {
            const fileList = document.getElementById('file-list');
            fileList.innerHTML = ''; // Clear the current list

            files.forEach(file => {
                let li = document.createElement('li');
                li.innerHTML = `${file} <button onclick="deleteFile('${file}')">Delete</button>`;
                fileList.appendChild(li);
            });
        });
}

function deleteFile(fileName) {
    if (confirm('Are you sure you want to delete this file?')) {
        window.location.href = `delete.php?file=${fileName}`;
    }
}
