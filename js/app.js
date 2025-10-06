document.addEventListener('DOMContentLoaded', () => {
    // Verificar sesión
    if (window.location.pathname.includes('juiciosAprendicesFicha.html')) {
        const user = localStorage.getItem('usuarioActivo');
        if (!user) {
            alert('Debes ingresar primero');
            window.location.href = 'index.html';
            return;
        }
        document.getElementById('userName').textContent = user;
        loadFichas();
    }

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('usuarioActivo');
            window.location.href = 'index.html';
        });
    }
});

async function loadFichas() {
    const fichaSelect = document.getElementById('fichaSelect');
    const fichas = await window.obtenerFichas();
    if (fichas.length === 0) {
        console.warn('No se encontraron fichas');
        return;
    }
    fichas.forEach(f => {
        const opt = document.createElement('option');
        opt.value = f.url;
        opt.textContent = f.codigo;
        fichaSelect.appendChild(opt);
    });
}

async function loadAprendices() {
    const fichaSelect = document.getElementById('fichaSelect');
    const aprendizSelect = document.getElementById('aprendizSelect');
    const urlFicha = fichaSelect.value;

    if (!urlFicha) {
        aprendizSelect.disabled = true;
        clearAprendizData();
        return;
    }

    aprendizSelect.disabled = false;
    aprendizSelect.innerHTML = '<option value="">Seleccione No. Documento Aprendiz</option>';
    const aprendices = await window.obtenerAprendices(urlFicha);
    window.aprendicesData = aprendices;
    aprendices.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a.NUMERO_DOCUMENTO;
        opt.textContent = a.NUMERO_DOCUMENTO;
        aprendizSelect.appendChild(opt);
    });
}

function showAprendizData() {
    const aprendizSelect = document.getElementById('aprendizSelect');
    const doc = aprendizSelect.value;
    if (!doc) {
        clearAprendizData();
        return;
    }

    const aprendiz = window.aprendicesData.find(a => a.NUMERO_DOCUMENTO === doc);
    if (!aprendiz) {
        clearAprendizData();
        return;
    }

    document.getElementById('programa').value = aprendiz.PROGRAMA || '';
    document.getElementById('estado').textContent = aprendiz.ESTADO_APRENDIZ || '';
    document.getElementById('nombres').textContent = aprendiz.NOMBRE || '';
    document.getElementById('apellidos').textContent = `${aprendiz.PRIMER_APELLIDO || ''} ${aprendiz.SEGUNDO_APELLIDO || ''}`.trim();

    let aprobados = 0;
    let porEvaluar = 0;
    const tableBody = document.getElementById('juiciosTableBody');
    tableBody.innerHTML = '';

    (aprendiz.RESULTADOS || []).forEach(res => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${res.COMPETENCIA || '-'}</td>
            <td>${res.RESULTADO_DE_APRENDIZAJE || '-'}</td>
            <td>${res.JUICIO_EVALUACION || '-'}</td>
            <td>${res.FECHA_Y_HORA || '-'}</td>
            <td>${res.INSTRUCTOR_QUE_EVALUO || '-'}</td>
        `;
        tableBody.appendChild(row);

        if (res.JUICIO_EVALUACION === 'APROBADO') aprobados++;
        else if (res.JUICIO_EVALUACION === 'POR EVALUAR') porEvaluar++;
    });

    document.getElementById('aprobados').textContent = aprobados;
    document.getElementById('porEvaluar').textContent = porEvaluar;
}

function clearAprendizData() {
    document.getElementById('programa').value = '';
    document.getElementById('estado').textContent = '';
    document.getElementById('nombres').textContent = '';
    document.getElementById('apellidos').textContent = '';
    document.getElementById('aprobados').textContent = '0';
    document.getElementById('porEvaluar').textContent = '0';
    document.getElementById('juiciosTableBody').innerHTML = '';
}