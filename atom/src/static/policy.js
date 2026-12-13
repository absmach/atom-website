// A local policy example, with the same order of precedence as Atom's checks.
const form = $('.simulator');
function evaluate() {
  const { active, publisher, deny } = form.elements;
  let reason = '';
  if (!active.checked) reason = 'The device is inactive. It cannot publish, even with a role.';
  else if (deny.checked) reason = 'An explicit deny takes precedence over any matching role.';
  else if (!publisher.checked) reason = 'No rule grants publish access, so Atom denies by default.';
  const result = $('.verdict');
  result.classList.toggle('denied', !!reason);
  setIcon(result, reason ? 'close' : 'check');
  $('.verdict strong span').textContent = reason ? 'Deny' : 'Allow';
  $('.response b').textContent = String(!reason);
  $('.reason').textContent = reason || 'The publisher role allows this device to publish telemetry.';
}
form.addEventListener('input', evaluate);
form.addEventListener('reset', () => queueMicrotask(evaluate));
addEventListener('pageshow', evaluate);
