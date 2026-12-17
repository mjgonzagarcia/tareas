
export default function login() {

    return `
        <div class="login-container">

            <h1>Bienvenido</h1>
            <p>Introduce tus datos para acceder</p>

            <form id="formulario">

                <label for="usuario">Usuario</label>
                <input
                    type="text"
                    id="usuario"
                    placeholder="Escribe tu usuario"
                    required
                >

                <label for="password">Contraseña</label>
                <input
                    type="password"
                    id="password"
                    placeholder="Escribe tu contraseña"
                    required
                >

                <button type="submit">Iniciar sesión</button>

                <p id="mensaje"></p>

            </form>

        </div>
    `;
}

document.addEventListener('submit', function(event) {

    if (event.target.id !== 'formulario') return;

    event.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;
    const mensaje = document.getElementById('mensaje');

    // Datos de prueba
    if (usuario === 'admin' && password === '1234') {

        mensaje.style.color = 'green';
        mensaje.textContent = '¡Acceso correcto! Bienvenido.';

    } else {

        mensaje.style.color = 'red';
        mensaje.textContent = 'Usuario o contraseña incorrectos.';

    }

});
