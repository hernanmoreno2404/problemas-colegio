let comments = [];
let isAdmin = false;

function showSection(id) {
  document.querySelectorAll('section').forEach(sec => sec.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

function adminLogin() {
  const password = prompt("Ingrese contraseña de administrador:");
  if(password === "admin123") {
    isAdmin = true;
    alert("Modo administrador activado");
    renderComments();
  } else {
    alert("Contraseña incorrecta");
  }
}

document.getElementById('commentForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const type = document.getElementById('type').value;
  const commentText = document.getElementById('comment').value;
  const date = new Date().toLocaleString();

  comments.push({name, type, commentText, date, approved: false});
  renderComments();
  this.reset();
});

function renderComments() {
  const list = document.getElementById('commentsList');
  list.innerHTML = '';
  comments.forEach((c, index) => {
    if(c.approved || isAdmin) {
      const div = document.createElement('div');
      div.className = 'comment';
      const icon = c.type === 'Queja' ? 'fa-exclamation-circle' : c.type === 'Sugerencia' ? 'fa-lightbulb' : 'fa-thumbs-up';
      div.innerHTML = `<i class="fas ${icon}"></i> <strong>${c.name}</strong> (${c.type}) <span>${c.date}</span><p>${c.commentText}</p>`;

      if(isAdmin) {
        const controls = document.createElement('div');
        controls.className = 'admin-controls';
        if(!c.approved) {
          const approveBtn = document.createElement('button');
          approveBtn.textContent = 'Aprobar';
          approveBtn.className = 'approve';
          approveBtn.onclick = () => { c.approved = true; renderComments(); };
          controls.appendChild(approveBtn);
        }
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.className = 'delete';
        deleteBtn.onclick = () => { comments.splice(index,1); renderComments(); };
        controls.appendChild(deleteBtn);

        div.appendChild(controls);
      }

      list.appendChild(div);
    }
  });
}

document.getElementById('surveyForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('¡Gracias por completar la encuesta!');
  this.reset();
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('¡Mensaje enviado!');
  this.reset();
});





