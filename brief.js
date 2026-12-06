const form = document.querySelector("#brief-form");
const description = document.querySelector("#description");
const feedback = document.querySelector("#feedback");

description.addEventListener("input", () => description.setCustomValidity(""));
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const task = description.value.trim();
  if (!task) {
    description.setCustomValidity("Добавьте описание задачи.");
    description.reportValidity();
    return;
  }
  const service = document.querySelector("#service").value;
  const brief = `Тип задачи: ${service}\n\n${task}`;
  if (event.submitter?.value === "email") {
    const subject = encodeURIComponent("Задача для WordPress: " + service);
    window.location.href = `mailto:jeka_kam@mail.ru?subject=${subject}&body=${encodeURIComponent(brief)}`;
    return;
  }
  try {
    await navigator.clipboard.writeText(brief);
    feedback.textContent = "Бриф скопирован.";
  } catch {
    feedback.textContent = "Буфер обмена недоступен. Описание можно скопировать вручную.";
    description.select();
  }
});
