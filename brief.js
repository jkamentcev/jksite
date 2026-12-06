(()=>{if(!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;const el=document.querySelector('.cursor-light');let x=-600,y=-600,tx=x,ty=y,frame=0;function draw(){x+=(tx-x)*.16;y+=(ty-y)*.16;el.style.transform='translate3d('+x+'px,'+y+'px,0)';if(Math.abs(tx-x)+Math.abs(ty-y)>.5)frame=requestAnimationFrame(draw);else frame=0}window.addEventListener('pointermove',e=>{tx=e.clientX-220;ty=e.clientY-220;if(!frame)frame=requestAnimationFrame(draw)},{passive:true});document.documentElement.addEventListener('pointerleave',()=>{tx=-600;ty=-600;if(!frame)frame=requestAnimationFrame(draw)})})();

const form = document.querySelector("#brief-form");
const description = document.querySelector("#description");
const contact = document.querySelector("#contact");
const feedback = document.querySelector("#feedback");
description.addEventListener("input", () => description.setCustomValidity(""));
contact.addEventListener("input", () => contact.setCustomValidity(""));
form.addEventListener("submit", async event => {
  event.preventDefault();
  const task = description.value.trim();
  if (!task) {
    description.setCustomValidity("Добавьте описание задачи.");
    description.reportValidity();
    return;
  }
  const service = document.querySelector("#service").value;
  const brief = `Тип задачи: ${service}\n\n${task}` + (contact.value.trim() ? "\n\nКонтакт: " + contact.value.trim() : "");
  if (event.submitter?.value === "telegram") {
    window.open("https://t.me/jkam90?text=" + encodeURIComponent(brief), "_blank", "noopener,noreferrer");
    return;
  }
  if (!contact.value.trim()) {
    contact.setCustomValidity("Укажите контакт для ответа.");
    contact.reportValidity();
    return;
  }
  const buttons = form.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);
  feedback.textContent = "Отправляем заявку…";
  try {
    const response = await fetch("send.php", {method:"POST", body:new FormData(form)});
    const result = await response.json();
    feedback.textContent = result.message;
    if (response.ok) form.reset();
  } catch {
    feedback.textContent = "Не удалось отправить заявку. Попробуйте позже или напишите в Telegram.";
  } finally {
    buttons.forEach(b => b.disabled = false);
  }
});
