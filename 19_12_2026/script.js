const form = document.getElementById('contact-form');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  alert('ส่งข้อความเสร็จสิ้น');
  form.reset();
});
