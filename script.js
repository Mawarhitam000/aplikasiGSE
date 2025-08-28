// GANTI DENGAN URL WEB APP YANG ANDA DAPATKAN DARI GOOGLE APPS SCRIPT
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzIg7Azb3NCdgXdDBKnGukspfD_flA65sjQ2EO8hOPLAeowOKaqXaB8-ccGA6giNyij5w/exec";

// --- FUNGSI BARU UNTUK NOTIFIKASI TOAST ---
function showToast(message, isError = false) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = message;
    toast.style.backgroundColor = isError ? '#EF4444' : '#22C55E';
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 4000);
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-pelaporan");
  const jenisRadios = document.querySelectorAll("input[name='jenis']");
  const indicatorCardsContainer = document.getElementById("indicator-cards-container");
  const subjekContainer = document.getElementById("subjek-container");
  const submitButton = document.getElementById("submit-button");
  const btnText = submitButton.querySelector(".btn-text");
  const btnLoader = submitButton.querySelector(".btn-loader");
  const notificationModal = document.getElementById("notification-modal");
  const closeNotificationButton = document.getElementById("close-notification");
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let currentDataIndikator = {};
  let nomorItemGlobal = 1;

  function capitalize(text) { return text.charAt(0).toUpperCase() + text.slice(1); }
  function triggerConfetti() {
    confettiCanvas.width = window.innerWidth; confettiCanvas.height = window.innerHeight;
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
    let confettiParticles = [];
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({ x: Math.random() * confettiCanvas.width, y: -20 - Math.random() * 20, size: Math.random() * 8 + 4, color: colors[Math.floor(Math.random() * colors.length)], speedX: Math.random() * 6 - 3, speedY: Math.random() * 5 + 2, angle: Math.random() * 360, spin: Math.random() < 0.5 ? -1 : 1, });
    }
    animateConfetti(confettiParticles);
  }
  function animateConfetti(particles) {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach((p, index) => {
        p.y += p.speedY; p.x += p.speedX; p.angle += p.spin * 5;
        confettiCtx.save(); confettiCtx.translate(p.x, p.y); confettiCtx.rotate(p.angle * Math.PI / 180);
        confettiCtx.fillStyle = p.color; confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        confettiCtx.restore();
        if (p.y > confettiCanvas.height) particles.splice(index, 1);
    });
    if (particles.length > 0) requestAnimationFrame(() => animateConfetti(particles));
    else confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }

  jenisRadios.forEach(radio => {
    radio.addEventListener("change", function () {
      indicatorCardsContainer.innerHTML = ""; subjekContainer.innerHTML = "";
      nomorItemGlobal = 1;
      currentDataIndikator = this.value === "Motorized" ? dataMotorized : dataNonMotorized;
      for (const key in currentDataIndikator) {
        const card = document.createElement('div');
        card.className = 'indicator-card'; card.dataset.category = key;
        card.innerHTML = `${icons[key] || ''}<div class="title">${capitalize(key)}</div><div class="count">${currentDataIndikator[key].length} item</div>`;
        const checklistWrapper = document.createElement('div');
        checklistWrapper.id = `checklist-${key}`; checklistWrapper.className = 'hidden';
        currentDataIndikator[key].forEach((subjek, index) => {
            const uniqueId = `${key}-${index}`;
            const subjekWrapper = document.createElement('div');
            subjekWrapper.className = 'p-4 border border-gray-200 rounded-lg subjek-item-wrapper';
            const subjekItem = document.createElement('div');
            subjekItem.className = 'subjek-item';
            const label = document.createElement('label');
            label.textContent = `${nomorItemGlobal}. ${subjek}`;
            label.className = 'block text-sm font-semibold text-gray-800 mb-3';
            subjekItem.appendChild(label);
            nomorItemGlobal++;
            const contentWrapper = document.createElement('div');
            contentWrapper.className = 'space-y-4';
            const pilihan = document.createElement('div');
            pilihan.className = 'flex flex-wrap gap-4 custom-radio';
            ["Yes", "No", "NA"].forEach(opt => {
                const optionWrapper = document.createElement('div');
                const radioInput = document.createElement('input');
                radioInput.type = 'radio'; radioInput.id = `radio-${uniqueId}-${opt}`; radioInput.name = `subjek-${uniqueId}`; radioInput.value = opt;
                const labelOpt = document.createElement('label');
                labelOpt.setAttribute('for', `radio-${uniqueId}-${opt}`); labelOpt.textContent = opt;
                optionWrapper.append(radioInput, labelOpt);
                pilihan.appendChild(optionWrapper);
            });
            contentWrapper.appendChild(pilihan);
            const detailsWrapper = document.createElement('div');
            detailsWrapper.className = 'hidden space-y-4 mt-4';
            const uploadWrapper = document.createElement('div');
            const uploadLabel = document.createElement('label');
            uploadLabel.className = 'block text-xs font-medium text-gray-600 mb-2';
            uploadLabel.textContent = 'Unggah Foto Bukti (jika ada)';
            uploadWrapper.appendChild(uploadLabel);
            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'flex items-center space-x-2';
            const fileInput = document.createElement('input');
            fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.name = `foto-${uniqueId}`; fileInput.className = 'hidden';
            const fileButton = document.createElement('button');
            fileButton.type = 'button';
            fileButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg> Pilih File`;
            fileButton.className = 'upload-button';
            const cameraButton = document.createElement('button');
            cameraButton.type = 'button';
            cameraButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.776 48.776 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" /></svg> Buka Kamera`;
            cameraButton.className = 'upload-button';
            buttonContainer.append(fileButton, cameraButton);
            uploadWrapper.appendChild(buttonContainer);
            const previewImage = document.createElement('img');
            previewImage.className = 'mt-3 rounded-lg w-full max-w-xs h-auto hidden border';
            uploadWrapper.appendChild(previewImage);
            uploadWrapper.appendChild(fileInput);
            detailsWrapper.appendChild(uploadWrapper);
            fileButton.addEventListener('click', () => { fileInput.removeAttribute('capture'); fileInput.click(); });
            cameraButton.addEventListener('click', () => { fileInput.setAttribute('capture', 'environment'); fileInput.click(); });
            fileInput.addEventListener('change', () => {
                if (fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) { previewImage.src = e.target.result; previewImage.classList.remove('hidden'); }
                    reader.readAsDataURL(fileInput.files[0]);
                } else { previewImage.classList.add('hidden'); }
            });
            const keteranganWrapper = document.createElement('div');
            const keteranganLabel = document.createElement('label');
            keteranganLabel.className = 'block text-xs font-medium text-gray-600 mb-1'; keteranganLabel.textContent = 'Keterangan Tambahan';
            const keterangan = document.createElement('textarea');
            keterangan.name = `keterangan-${uniqueId}`; keterangan.rows = 2; keterangan.placeholder = 'Contoh: Ditemukan sedikit rembesan'; keterangan.className = 'form-input';
            keteranganWrapper.append(keteranganLabel, keterangan);
            detailsWrapper.appendChild(keteranganWrapper);
            contentWrapper.appendChild(detailsWrapper);
            subjekItem.appendChild(contentWrapper);
            subjekWrapper.appendChild(subjekItem);
            checklistWrapper.appendChild(subjekWrapper);
            pilihan.querySelectorAll('input[type="radio"]').forEach(radioInput => {
                radioInput.addEventListener('change', () => { detailsWrapper.classList.toggle('hidden', !(radioInput.value === 'No')); });
            });
        });
        indicatorCardsContainer.appendChild(card);
        subjekContainer.appendChild(checklistWrapper);
        card.addEventListener('click', function() {
            document.querySelectorAll('#subjek-container > div').forEach(div => div.classList.add('hidden'));
            const targetChecklist = document.getElementById(`checklist-${key}`);
            targetChecklist.classList.remove('hidden');
            targetChecklist.querySelectorAll('.subjek-item-wrapper').forEach(item => {
                item.classList.remove('fadeInDown'); void item.offsetWidth; item.classList.add('fadeInDown');
            });
            document.querySelectorAll('.indicator-card').forEach(c => c.classList.remove('active', 'embossed'));
            this.classList.add('active', 'embossed');
        });
      }
    });
  });

  function resetForm() {
    form.reset();
    indicatorCardsContainer.innerHTML = "";
    subjekContainer.innerHTML = "";
    document.querySelectorAll("input[name='jenis']").forEach(r => r.checked = false);
    if(window.clearSignatureCanvas) window.clearSignatureCanvas();
  }

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    form.classList.add('is-loading');
    btnText.classList.add("hidden"); btnLoader.classList.remove("hidden"); submitButton.disabled = true;
    if(window.saveSignatureToInput) window.saveSignatureToInput();
    const formData = new FormData(form);
    const namaTenant = formData.get('nama_tenant');
    const tanggalPemeriksaan = formData.get('tanggal_pemeriksaan');
    const jenisTenantRadio = document.querySelector('input[name="jenis"]:checked');
    const signatureData = formData.get('signature_data');
    const namaPenandaTangan = formData.get('nama_penanda_tangan');
    if (!jenisTenantRadio) {
        showToast("Harap pilih Jenis Tenant terlebih dahulu.", true);
        btnText.classList.remove("hidden"); btnLoader.classList.add("hidden"); submitButton.disabled = false;
        form.classList.remove('is-loading');
        return;
    }
    const jenisTenant = jenisTenantRadio.nextElementSibling.textContent;
    const hasilPemeriksaan = [];
    let nomorKirim = 1;
    for (const kategori in currentDataIndikator) {
        for (const [index, itemText] of currentDataIndikator[kategori].entries()) {
            const uniqueId = `${kategori}-${index}`;
            const radioNo = document.querySelector(`#radio-${uniqueId}-No:checked`);
            const radioNA = document.querySelector(`#radio-${uniqueId}-NA:checked`);
            let status = 'Yes';
            if (radioNo) { status = 'No'; } else if (radioNA) { status = 'NA'; }
            let keterangan = ''; let evidenData = '';
            if (status === 'No') {
                keterangan = document.querySelector(`textarea[name="keterangan-${uniqueId}"]`).value;
                const fileInput = document.querySelector(`input[name="foto-${uniqueId}"]`);
                if (fileInput && fileInput.files.length > 0) {
                    const imageFile = fileInput.files[0];
                    const options = { maxSizeMB: 0.5, maxWidthOrHeight: 1024, useWebWorker: true };
                    try {
                        const compressedFile = await imageCompression(imageFile, options);
                        evidenData = await toBase64(compressedFile);
                    } catch (error) { console.error('Gagal mengompres atau mengubah file:', error); evidenData = 'Gagal memproses file'; }
                }
            }
            hasilPemeriksaan.push({ nomorItem: nomorKirim, kategori: kategori, item: itemText, status: status, keterangan: keterangan, eviden: evidenData.split(',')[1] || '' });
            nomorKirim++;
        }
    }
    const payload = { namaTenant: namaTenant, jenisTenant: jenisTenant, tanggal: tanggalPemeriksaan, signatureData: signatureData.split(',')[1] || '', namaPenandaTangan: namaPenandaTangan, hasilPemeriksaan: hasilPemeriksaan };
    try {
        await fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', cache: 'no-cache', headers: { 'Content-Type': 'application/json' }, redirect: 'follow', body: JSON.stringify(payload) });
        const notificationMessage = document.getElementById('notification-message');
        const dateParts = tanggalPemeriksaan.split('-');
        const dateObject = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
        const formattedDate = dateObject.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        notificationMessage.innerHTML = `Laporan untuk <strong>${namaTenant}</strong> pada tanggal <strong>${formattedDate}</strong> telah berhasil dikirim.`;
        showToast("Laporan berhasil ditambahkan!", "success");
        notificationModal.classList.remove("hidden");
        resetForm();
        if (window.clearSignatureCanvas) window.clearSignatureCanvas();
        // Trigger confetti effect
        if (typeof triggerConfetti === 'function') triggerConfetti();
    } catch (error) {
        console.error('Error saat mengirim data:', error);
        showToast('Terjadi kesalahan saat mengirim laporan. Coba lagi.', true);
    } finally {
        btnText.classList.remove("hidden"); btnLoader.classList.add("hidden"); submitButton.disabled = false;
        form.classList.remove('is-loading');
    }
  });

  const toBase64 = file => new Promise((resolve, reject) => {
      const reader = new FileReader(); reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result); reader.onerror = error => reject(error);
  });

  closeNotificationButton.addEventListener("click", () => {
      notificationModal.classList.add("hidden"); resetForm();
  });

  const signatureCanvas = document.getElementById('signature-pad');
  const signaturePlaceholder = document.getElementById('placeholder-text');
  const clearSignatureButton = document.getElementById('clear-signature-button');
  const signatureDataInput = document.getElementById('signature-data');
  let sigCtx, hasSigned = false;
  if (signatureCanvas) {
    sigCtx = signatureCanvas.getContext('2d');
    let isDrawing = false; let lastX = 0; let lastY = 0;
    function resizeSignatureCanvas() {
        const ratio = Math.max(window.devicePixelRatio || 1, 1);
        signatureCanvas.width = signatureCanvas.offsetWidth * ratio;
        signatureCanvas.height = signatureCanvas.offsetHeight * ratio;
        signatureCanvas.getContext('2d').scale(ratio, ratio);
        clearSignatureCanvas(false); 
    }
    window.addEventListener('resize', resizeSignatureCanvas);
    resizeSignatureCanvas();
    function clearSignatureCanvas(showPlaceholder = true) {
        sigCtx.clearRect(0, 0, signatureCanvas.width, signatureCanvas.height);
        hasSigned = false;
        if (showPlaceholder && signaturePlaceholder) { signaturePlaceholder.classList.remove('hidden'); }
        if(signatureDataInput) { signatureDataInput.value = ''; }
    }
    function draw(e) {
        if (!isDrawing) return;
        if (!hasSigned) { if (signaturePlaceholder) signaturePlaceholder.classList.add('hidden'); hasSigned = true; }
        sigCtx.strokeStyle = '#111827'; sigCtx.lineWidth = 2; sigCtx.lineCap = 'round'; sigCtx.lineJoin = 'round';
        sigCtx.beginPath(); sigCtx.moveTo(lastX, lastY);
        const [currentX, currentY] = getMousePos(e);
        sigCtx.lineTo(currentX, currentY); sigCtx.stroke();
        [lastX, lastY] = [currentX, currentY];
    }
    function getMousePos(e) {
        const rect = signatureCanvas.getBoundingClientRect();
        let clientX, clientY;
        if (e.touches && e.touches.length > 0) { clientX = e.touches[0].clientX; clientY = e.touches[0].clientY; } 
        else { clientX = e.clientX; clientY = e.clientY; }
        return [clientX - rect.left, clientY - rect.top];
    }
    window.saveSignatureToInput = function() {
        if (hasSigned && signatureDataInput) { signatureDataInput.value = signatureCanvas.toDataURL('image/png'); }
    }
    window.clearSignatureToInput = clearSignatureCanvas;
    signatureCanvas.addEventListener('mousedown', (e) => { isDrawing = true; [lastX, lastY] = getMousePos(e); });
    signatureCanvas.addEventListener('mousemove', draw);
    signatureCanvas.addEventListener('mouseup', () => { isDrawing = false; saveSignatureToInput(); });
    signatureCanvas.addEventListener('mouseout', () => isDrawing = false);
    signatureCanvas.addEventListener('touchstart', (e) => { e.preventDefault(); isDrawing = true; [lastX, lastY] = getMousePos(e); });
    signatureCanvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); });
    signatureCanvas.addEventListener('touchend', () => { isDrawing = false; saveSignatureToInput(); });
    if (clearSignatureButton) { clearSignatureButton.addEventListener('click', () => clearSignatureCanvas()); }
  }
  
  // --- PERBAIKAN FINAL: LOGIKA UNIVERSAL UNTUK EFEK TIMBUL ---
  form.addEventListener('change', function(e) {
      // Periksa apakah elemen yang berubah adalah tombol radio di dalam .custom-radio
      if (e.target.type === 'radio' && e.target.closest('.custom-radio')) {
          const radio = e.target;
          const container = radio.closest('.custom-radio');

          // Hapus efek timbul dari semua label di dalam grup yang sama
          container.querySelectorAll('label').forEach(label => {
              label.classList.remove('embossed');
          });

          // Tambahkan efek timbul pada label yang sesuai dengan radio yang baru dipilih
          const targetLabel = container.querySelector(`label[for="${radio.id}"]`);
          if (targetLabel) {
              targetLabel.classList.add('embossed');
          }
      }
  });

  const allButtons = document.querySelectorAll('button');
  allButtons.forEach(button => {
      button.addEventListener('mousedown', () => { button.classList.add('btn-click-effect'); });
      button.addEventListener('mouseup', () => { button.classList.remove('btn-click-effect'); });
      button.addEventListener('mouseleave', () => { button.classList.remove('btn-click-effect'); });
  });

  const glow = document.getElementById('cursor-glow');
  window.addEventListener('mousemove', (e) => {
      if (glow) {
          requestAnimationFrame(() => {
              glow.style.left = `${e.clientX}px`;
              glow.style.top = `${e.clientY}px`;
          });
      }
  });
});