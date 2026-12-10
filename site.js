(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  const rows = [
    {
      day: 'Mon · 09:00', pillar: 'Helpful Tips', format: 'How-To Carousel',
      hook: 'Example: “3 simple ways to [solve common client problem] this week.”',
      status: 'Scheduled',
      caption: 'Slide 1 asks a question your customers often have. Slides 2–4 share three easy tips, and Slide 5 reminds readers to save the post for later.',
      objective: 'Goal: Help followers learn something useful and encourage post saves.'
    },
    {
      day: 'Wed · 11:30', pillar: 'Behind the Scenes', format: 'Short Video / Reel',
      hook: 'Example: “A quick look at how we prepare [product/service] each day.”',
      status: 'Drafted',
      caption: 'A short 15-second clip showing your daily work routine or workspace, paired with simple on-screen text and a friendly caption.',
      objective: 'Goal: Build trust by showing the care behind your everyday work.'
    },
    {
      day: 'Fri · 10:00', pillar: 'Client Trust', format: 'Single Post · FAQ',
      hook: 'Example: “Common questions about working with [Your Brand].”',
      status: 'Queued',
      caption: 'A clean single graphic answering top customer questions about timelines, pricing, or how to get started, ending with an invitation to send a message.',
      objective: 'Goal: Answer repeated questions and help new clients take the next step.'
    },
    {
      day: 'Sat · 09:30', pillar: 'Helpful Tips', format: 'Monthly Recap Story',
      hook: 'Example: “This month’s highlights + a quick poll for next month.”',
      status: 'Published',
      caption: 'Two short Story slides sharing this month’s work, plus a poll asking followers what topic they want to see next.',
      objective: 'Goal: Keep followers engaged and gather ideas for next month’s content calendar.'
    }
  ];

  const mobileMenuBtn = $('mobileMenuBtn');
  const mobileNav = $('mobileNav');
  const menuIconOpen = $('menuIconOpen');
  const menuIconClose = $('menuIconClose');
  function closeMobileMenu() {
    mobileNav.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
  }
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('hidden');
    mobileNav.classList.toggle('hidden', !isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    menuIconOpen.classList.toggle('hidden', isOpen);
    menuIconClose.classList.toggle('hidden', !isOpen);
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => link.addEventListener('click', closeMobileMenu));

  const tabs = [...document.querySelectorAll('.specimen-tab')];
  const panels = [...document.querySelectorAll('.specimen-panel')];
  function selectTab(tab) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle('bg-ink', selected);
      item.classList.toggle('text-paper', selected);
      item.classList.toggle('text-muted', !selected);
      item.classList.toggle('hover:text-ink', !selected);
    });
    panels.forEach((panel) => panel.classList.toggle('hidden', panel.id !== tab.getAttribute('aria-controls')));
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      let next = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    });
  });
  selectTab(tabs[0]);

  const modal = $('specimenModal');
  let focusBeforeModal = null;
  function openModal(row) {
    focusBeforeModal = document.activeElement;
    $('modalPillarBadge').textContent = row.pillar;
    $('modalTitle').textContent = row.format;
    $('modalSlot').textContent = row.day;
    $('modalFormat').textContent = `${row.format} · Meta Business Suite`;
    $('modalCaption').textContent = row.caption;
    $('modalObjective').textContent = row.objective;
    modal.classList.remove('hidden');
    $('closeModalBtn').focus();
  }
  function closeModal() {
    modal.classList.add('hidden');
    if (focusBeforeModal instanceof HTMLElement) focusBeforeModal.focus();
  }
  $('closeModalBtn').addEventListener('click', closeModal);
  $('modalDoneBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => {
    if (modal.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key !== 'Tab') return;
    const focusable = [...modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  const tableBody = $('contentPlanBody');
  function renderRows(pillar = 'all') {
    const visible = pillar === 'all' ? rows : rows.filter((row) => row.pillar === pillar);
    tableBody.innerHTML = visible.map((row) => {
      const badge = ['Scheduled', 'Published'].includes(row.status)
        ? 'bg-sagetint text-sage border-sage/30' : 'bg-sand text-ink border-line';
      return `<tr tabindex="0" role="button" data-day="${escapeHtml(row.day)}" aria-label="View details for ${escapeHtml(row.day)} ${escapeHtml(row.format)}" class="cursor-pointer hover:bg-sand/40 transition-colors">
        <td class="py-3.5 pr-4 font-medium text-ink whitespace-nowrap">${escapeHtml(row.day)}</td>
        <td class="py-3.5 px-4 text-muted whitespace-nowrap">${escapeHtml(row.pillar)}</td>
        <td class="py-3.5 px-4 text-ink whitespace-nowrap">${escapeHtml(row.format)}</td>
        <td class="py-3.5 px-4 text-muted">${escapeHtml(row.hook)}</td>
        <td class="py-3.5 pl-4 text-right whitespace-nowrap"><span class="inline-block px-2.5 py-0.5 rounded-full border text-xs font-medium ${badge}">${escapeHtml(row.status)}</span></td>
      </tr>`;
    }).join('');
  }
  tableBody.addEventListener('click', (event) => {
    const row = event.target.closest('tr[data-day]');
    if (row) openModal(rows.find((item) => item.day === row.dataset.day));
  });
  tableBody.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('tr[data-day]')) {
      event.preventDefault();
      event.target.click();
    }
  });
  renderRows();
  document.querySelectorAll('.pillar-filter').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.pillar === 'all'));
    button.addEventListener('click', () => {
      document.querySelectorAll('.pillar-filter').forEach((item) => {
        const selected = item === button;
        item.setAttribute('aria-pressed', String(selected));
        item.classList.toggle('bg-sagetint', selected);
        item.classList.toggle('text-ink', selected);
        item.classList.toggle('font-medium', selected);
        item.classList.toggle('text-muted', !selected);
      });
      renderRows(button.dataset.pillar);
    });
  });
  $('toggleReportBtn').addEventListener('click', () => {
    const visible = $('sampleReportDrawer').classList.toggle('hidden');
    $('toggleReportBtn').setAttribute('aria-expanded', String(!visible));
    $('toggleReportBtn').textContent = visible ? 'See Sample Monthly Report' : 'Hide Sample Monthly Report';
  });

  $('copyTemplateBtn').addEventListener('click', async () => {
    const value = 'Date,Time,Post Topic,Format,Caption Idea,Design Link,Status,Monthly Note';
    try {
      await navigator.clipboard.writeText(value);
      $('copyTemplateLabel').textContent = 'Copied!';
      setTimeout(() => { $('copyTemplateLabel').textContent = 'Copy Spreadsheet Column Headers'; }, 2200);
    } catch {
      $('copyTemplateLabel').textContent = 'Copy unavailable; please select the table headers above';
    }
  });

  const servicePills = [...document.querySelectorAll('.service-pill')];
  const selectedService = $('selectedServiceInput');
  servicePills.forEach((pill) => {
    pill.setAttribute('aria-pressed', String(pill.dataset.service === selectedService.value));
    pill.addEventListener('click', () => {
      selectedService.value = pill.dataset.service;
      servicePills.forEach((item) => {
        const selected = item === pill;
        item.setAttribute('aria-pressed', String(selected));
        item.classList.toggle('border-ink', selected);
        item.classList.toggle('bg-sagetint', selected);
        item.classList.toggle('text-ink', selected);
        item.classList.toggle('font-medium', selected);
        item.classList.toggle('border-line', !selected);
        item.classList.toggle('bg-paper', !selected);
        item.classList.toggle('text-muted', !selected);
        item.textContent = `${selected ? '✓' : '+'} ${item.dataset.service}`;
      });
      syncMailto();
    });
  });

  const nameInput = $('senderName');
  const emailInput = $('senderEmail');
  const phoneInput = $('senderPhone');
  const phoneField = $('phoneField');
  const businessInput = $('businessName');
  const followupInput = $('preferredFollowup');
  const messageInput = $('draftMessage');
  const emailLink = $('sendEmailLink');
  const errorBanner = $('formErrorBanner');
  const statusBanner = $('formStatusBanner');
  const recipient = 'balqistnaurahs@gmail.com';

  function payload() {
    return {
      name: nameInput.value.trim(), email: emailInput.value.trim(),
      phone: phoneInput.value.trim(), business: businessInput.value.trim(),
      service: selectedService.value, followup: followupInput.value,
      message: messageInput.value.trim()
    };
  }
  function mailto(data) {
    const subject = `Virtual Assistant Inquiry — ${data.service} (${data.name || 'New contact'})`;
    const body = [
      'Hi Balqist,', '', data.message || 'I would love to learn more about working together.', '', '---',
      `Name: ${data.name || '-'}`, `Email: ${data.email || '-'}`,
      `Phone / WhatsApp: ${data.phone || '-'}`, `Business: ${data.business || '-'}`,
      `Support Needed: ${data.service}`, `Preferred Reply: ${data.followup}`
    ].join('\n');
    return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  function syncMailto() { emailLink.href = mailto(payload()); }
  function syncPhoneField() {
    const needed = followupInput.value !== 'Email Reply';
    phoneField.classList.toggle('hidden', !needed);
    phoneInput.required = needed;
    if (!needed) phoneInput.value = '';
    syncMailto();
  }
  [nameInput, emailInput, phoneInput, businessInput, messageInput].forEach((input) => input.addEventListener('input', syncMailto));
  followupInput.addEventListener('change', syncPhoneField);
  syncPhoneField();

  $('fillSamplePromptBtn').addEventListener('click', () => {
    messageInput.value = `Hi Balqist, I would love weekly help with ${selectedService.value.toLowerCase()}. Right now, I want to get a simple weekly schedule in place and keep my monthly updates organized.`;
    syncMailto();
    messageInput.focus();
  });
  function showError(message, input) {
    statusBanner.classList.add('hidden');
    errorBanner.textContent = message;
    errorBanner.classList.remove('hidden');
    input?.focus();
  }
  $('inquiryForm').addEventListener('submit', (event) => {
    event.preventDefault();
    errorBanner.classList.add('hidden');
    statusBanner.classList.add('hidden');
    const data = payload();
    if (!data.name) return showError('Please enter your name.', nameInput);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return showError('Please enter a valid email address.', emailInput);
    if (phoneInput.required && !data.phone) return showError('Please add a phone or WhatsApp number for your preferred reply.', phoneInput);
    if (!data.message) return showError('Please write a short message.', messageInput);

    const url = mailto(data);
    emailLink.href = url;
    statusBanner.textContent = 'Check your email app for a draft, then press Send there. Your message has not been sent by this website. If no draft opens, use “Open in Email App” below.';
    statusBanner.classList.remove('hidden');
    window.location.href = url;
  });
})();
