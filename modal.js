(function () {
  const html = `
<div id="cita-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-label="Agendar cita">
  <div class="modal-card">

    <!-- Header -->
    <div class="modal-header">
      <button class="modal-close" aria-label="Cerrar">
        <svg width="20" height="20" stroke="#fff" fill="none" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <div class="modal-header-logo">
        <span class="logo-mark" style="width:32px;height:32px;font-size:14px">B</span>
        <span style="font-family:var(--font-display);font-size:18px;font-weight:500;color:#fff">Biomotion</span>
      </div>
      <h2 class="modal-title">Agenda tu cita</h2>
      <p class="modal-subtitle">Completa el formulario y nos comunicaremos contigo para confirmar el horario.</p>
    </div>

    <!-- Form state -->
    <form class="modal-form" novalidate>
      <div class="modal-body">

        <div class="modal-row">
          <div class="modal-field">
            <label for="cita-nombre">Nombre completo *</label>
            <input id="cita-nombre" type="text" placeholder="Ej. María González" required>
          </div>
          <div class="modal-field">
            <label for="cita-tel">Teléfono *</label>
            <input id="cita-tel" type="tel" placeholder="+52 735 000 0000" required>
          </div>
        </div>

        <div class="modal-field">
          <label for="cita-servicio">Servicio de interés *</label>
          <div class="modal-select-wrap">
            <select id="cita-servicio" required>
              <option value="" disabled selected>Selecciona un servicio…</option>
              <option>Fisioterapia</option>
              <option>Consulta médica</option>
              <option>Nutrición</option>
              <option>Psicología</option>
              <option>Cosmetología</option>
              <option>Odontología</option>
              <option>No sé — quiero orientación</option>
            </select>
            <svg width="16" height="16" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>

        <div class="modal-row">
          <div class="modal-field">
            <label for="cita-fecha">Fecha preferida</label>
            <input id="cita-fecha" type="date">
          </div>
          <div class="modal-field">
            <label for="cita-hora">Hora preferida</label>
            <div class="modal-select-wrap">
              <select id="cita-hora">
                <option value="" disabled selected>Horario…</option>
                <option>8:00 a.m.</option>
                <option>9:00 a.m.</option>
                <option>10:00 a.m.</option>
                <option>11:00 a.m.</option>
                <option>12:00 p.m.</option>
                <option>1:00 p.m.</option>
                <option>2:00 p.m.</option>
                <option>3:00 p.m.</option>
                <option>4:00 p.m.</option>
                <option>5:00 p.m.</option>
                <option>6:00 p.m.</option>
                <option>7:00 p.m.</option>
              </select>
              <svg width="16" height="16" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        <div class="modal-field">
          <label for="cita-motivo">Motivo de consulta <span style="color:var(--text-muted);font-weight:400">(opcional)</span></label>
          <textarea id="cita-motivo" rows="3" placeholder="Cuéntanos brevemente qué te trae a la clínica…"></textarea>
        </div>

        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center">
          Solicitar mi cita
        </button>

        <div class="modal-alt">
          <span>¿Prefieres hablar con nosotros?</span>
          <a href="https://wa.me/527355316111" target="_blank" rel="noopener" class="modal-wa-link">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Escríbenos por WhatsApp
          </a>
        </div>

      </div>
    </form>

    <!-- Success state -->
    <div class="modal-success" style="display:none">
      <div class="modal-success-icon">
        <svg width="32" height="32" stroke="var(--teal-600)" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
      </div>
      <h3 class="modal-success-title">¡Solicitud recibida!</h3>
      <p class="modal-success-msg">Nos comunicaremos contigo en menos de 2 horas durante el horario de atención (Lun–Sáb 8 a.m.–8 p.m.) para confirmar tu cita.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
        <button class="btn btn-primary modal-close-success">Listo</button>
        <a href="https://wa.me/527355316111" class="btn btn-accent" target="_blank" rel="noopener">WhatsApp →</a>
      </div>
    </div>

  </div>
</div>`;

  document.body.insertAdjacentHTML('beforeend', html);

  const overlay = document.getElementById('cita-modal');
  const form    = overlay.querySelector('.modal-form');
  const success = overlay.querySelector('.modal-success');

  function openModal() {
    overlay.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
    overlay.querySelector('#cita-nombre').focus();
  }
  function closeModal() {
    overlay.classList.remove('modal--open');
    document.body.style.overflow = '';
    setTimeout(() => {
      form.style.display = '';
      success.style.display = 'none';
      form.reset();
    }, 300);
  }

  document.querySelectorAll('[data-open-modal]').forEach(function(btn) {
    btn.addEventListener('click', function(e) { e.preventDefault(); openModal(); });
  });

  overlay.querySelector('.modal-close').addEventListener('click', closeModal);
  overlay.querySelector('.modal-close-success').addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeModal(); });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    form.style.display = 'none';
    success.style.display = 'flex';
  });
})();
