const form = document.getElementById('formUsuario');
const listaUsuarios = document.getElementById('listaUsuarios');
const URL = 'http://localhost:3000/usuarios';

async function obtenerUsuarios() {
    const res = await fetch(URL);
    const usuarios = await res.json();
    listaUsuarios.innerHTML = '';
    usuarios.forEach(u => {
        const li = document.createElement('li');
        li.textContent = `${u.nombre} - ${u.correo} - ${u.edad}`;
        listaUsuarios.appendChild(li);
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const edad = document.getElementById('edad').value;
    const res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, edad })
    });
    if (res.ok) {
        alert('Usuario creado!');
        form.reset();
        obtenerUsuarios();
    } else {
        alert('Error al crear usuario');
    }
});

obtenerUsuarios();