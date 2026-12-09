(() => {
  const root = document.querySelector("[data-complaints]");
  if (!root) return;

  const STORAGE_KEY = "setexComplaints";
  const views = root.querySelectorAll("[data-view]");
  const steps = root.querySelectorAll("[data-step]");
  const stepper = root.querySelectorAll(".complaints-steps li");
  const form = root.querySelector("#complaint-form");
  let current = 1;

  const store = {
    read() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
    },
    write(data) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* sin almacenamiento */ }
    }
  };

  function showView(name) {
    views.forEach(view => { view.hidden = view.dataset.view !== name; });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showStep(n) {
    current = n;
    steps.forEach(step => { step.hidden = Number(step.dataset.step) !== n; });
    stepper.forEach((item, index) => item.classList.toggle("is-reached", index < n));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  root.addEventListener("click", event => {
    const go = event.target.closest("[data-go]");
    if (go) {
      if (go.dataset.go === "form") { form.reset(); resetRepeaters(); showStep(1); }
      showView(go.dataset.go);
      return;
    }
    const eye = event.target.closest("[data-toggle-password]");
    if (eye) {
      const input = eye.parentElement.querySelector("input");
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      eye.setAttribute("aria-label", visible ? "Mostrar clave" : "Ocultar clave");
      return;
    }
    const add = event.target.closest("[data-add]");
    if (add) addPerson(add.dataset.add);
  });

  function personTemplate(kind, n) {
    const required = kind === "accused" ? "required" : "";
    const star = kind === "accused" ? "*" : "";
    const label = kind === "accused" ? "Denunciado" : "Testigo";
    return `<div class="complaints-person" data-person="${kind}">
      <h3>${label} ${n}</h3>
      <div class="complaints-field"><label>Nombre y apellidos${star}</label><input type="text" name="${kind}-name[]" ${required}></div>
      <div class="complaints-field"><label>Cargo en la empresa${star}</label><input type="text" name="${kind}-role[]" ${required}></div>
    </div>`;
  }

  function addPerson(kind) {
    const list = root.querySelector(`[data-list="${kind}"]`);
    list.insertAdjacentHTML("beforeend", personTemplate(kind, list.children.length + 1));
  }

  function resetRepeaters() {
    root.querySelectorAll("[data-list]").forEach(list => { list.innerHTML = ""; });
    addPerson("accused");
    addPerson("witness");
    root.querySelector("#key-error").hidden = true;
  }

  function validStep(n) {
    const fields = [...steps[n - 1].querySelectorAll("input, select, textarea")];
    for (const field of fields) {
      if (!field.checkValidity()) { field.reportValidity(); return false; }
    }
    return true;
  }

  root.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => {
    if (!validStep(current)) return;
    if (current === 2) {
      const key = form.elements["key"].value;
      const same = key === form.elements["key-confirm"].value;
      root.querySelector("#key-error").hidden = same;
      if (!same) return;
    }
    showStep(current + 1);
  }));
  root.querySelectorAll("[data-prev]").forEach(button => button.addEventListener("click", () => showStep(current - 1)));

  function newCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    return "SX-" + [...bytes].map(b => alphabet[b % alphabet.length]).join("");
  }

  root.querySelector("[data-submit]").addEventListener("click", () => {
    const data = store.read();
    const code = newCode();
    data[code] = {
      key: form.elements["key"].value,
      category: form.elements["category"].value,
      date: new Date().toLocaleDateString("es-ES"),
      status: "Recibida"
    };
    store.write(data);
    root.querySelector("#complaint-code").textContent = code;
    showStep(4);
  });

  root.querySelector("#lookup-form").addEventListener("submit", event => {
    event.preventDefault();
    const code = event.target.elements["code"].value.trim().toUpperCase();
    const key = event.target.elements["lookup-key"].value;
    const record = store.read()[code];
    const result = root.querySelector("#lookup-result");
    const error = root.querySelector("#lookup-error");
    const valid = record && record.key === key;
    error.hidden = Boolean(valid);
    result.hidden = !valid;
    if (valid) {
      result.innerHTML = `<strong>Estado:</strong> ${record.status}<br><strong>Categoría:</strong> ${record.category}<br><strong>Fecha de comunicación:</strong> ${record.date}`;
    }
  });

  resetRepeaters();
  showStep(1);
  showView("home");
})();
