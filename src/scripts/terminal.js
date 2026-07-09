// Terminal interactivity
export function setupTerminal() {
  const cmdInput = document.getElementById('cmdInput');
  const cmdOutput = document.getElementById('cmdOutput');

  if (!cmdInput || !cmdOutput) return;

  const commands = {
    help: `
        <span style="color: var(--accent-1);">COMANDOS DISPONIBLES:</span><br/>
        <span style="color: var(--text-secondary);">exp</span>       - Ver experiencia laboral<br/>
        <span style="color: var(--text-secondary);">skills</span>    - Ver habilidades técnicas<br/>
        <span style="color: var(--text-secondary);">projects</span>  - Ver proyectos<br/>
        <span style="color: var(--text-secondary);">edu</span>       - Ver formación académica<br/>
        <span style="color: var(--text-secondary);">contact</span>   - Ir a contacto<br/>
        <span style="color: var(--text-secondary);">cv</span>        - Descargar CV<br/>
        <span style="color: var(--text-secondary);">clear</span>     - Limpiar terminal<br/>
        <span style="color: var(--text-secondary);">whoami</span>    - Mostrar información
      `,
    exp: 'Navegando a <span style="color: var(--accent-1);">experiencia</span>...',
    experience: 'Navegando a <span style="color: var(--accent-1);">experiencia</span>...',
    skills: 'Navegando a <span style="color: var(--accent-1);">habilidades</span>...',
    projects: 'Navegando a <span style="color: var(--accent-1);">proyectos</span>...',
    edu: 'Navegando a <span style="color: var(--accent-1);">formación</span>...',
    education: 'Navegando a <span style="color: var(--accent-1);">formación</span>...',
    contact: 'Navegando a <span style="color: var(--accent-1);">contacto</span>...',
    cv: 'Descargando <span style="color: var(--accent-1);">CV</span>...',
    whoami: `
        <span style="color: var(--accent-1);">OSCAR CRUZ CHAVEZ</span><br/>
        <span style="color: var(--text-secondary);">Ingeniero Informático · 2021-2026</span><br/>
        <span style="color: var(--text-secondary);">Front-End Developer · Soporte Técnico</span><br/>
        <span style="color: var(--text-secondary);">📍 México</span>
      `,
    clear: 'clear'
  };

  cmdInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const input = cmdInput.value.trim().toLowerCase();
      cmdInput.value = '';

      if (input === '') return;

      cmdOutput.innerHTML = `<span style="color: var(--accent-1);">➜</span> ${input}<br/>`;

      if (input === 'clear') {
        cmdOutput.innerHTML = '';
        return;
      }

      if (commands[input]) {
        if (input === 'exp' || input === 'experience' || input === 'skills' || input === 'projects' ||
            input === 'edu' || input === 'education' || input === 'contact') {
          const targetMap = {
            'exp': '#experience',
            'experience': '#experience',
            'skills': '#skills',
            'projects': '#projects',
            'edu': '#education',
            'education': '#education',
            'contact': '#contact'
          };
          const target = targetMap[input];
          cmdOutput.innerHTML += commands[input];
          setTimeout(() => {
            const el = document.querySelector(target);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 400);
        } else if (input === 'cv') {
          cmdOutput.innerHTML += commands[input];
          setTimeout(() => {
            window.location.href = '/CV/Currículum_Vitae_Oscar_Cruz_Chavez.pdf';
          }, 500);
        } else {
          cmdOutput.innerHTML += commands[input];
        }
      } else {
        cmdOutput.innerHTML +=
          `<span style="color: var(--accent-danger);">COMANDO NO RECONOCIDO: ${input}</span><br/>
                    <span style="color: var(--text-muted);">Escribe 'help' para ver los comandos disponibles</span>`;
      }

      cmdOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Command buttons
  document.querySelectorAll('.cmd-btn[data-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const section = target.replace('#', '');
      const cmdMap = {
        'experience': 'exp',
        'skills': 'skills',
        'projects': 'projects',
        'education': 'edu',
        'contact': 'contact'
      };
      cmdInput.value = cmdMap[section] || section;
      cmdInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    });
  });

  // Download CV button
  const cmdDownload = document.getElementById('cmdDownload');
  if (cmdDownload) {
    cmdDownload.addEventListener('click', () => {
      cmdInput.value = 'cv';
      cmdInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    });
  }
}
