// cabinet/js/cabinet.js

// ========== РАБОТА С СООБЩЕНИЯМИ ==========
function loadMessages() {
    let messages = JSON.parse(localStorage.getItem('lk_messages') || '[]');
    const container = document.getElementById('messages-list');
    if (!container) return;
    
    if (messages.length === 0) {
        container.innerHTML = '<div class="card" style="text-align:center;">Нет сообщений. Напишите вашему менеджеру.</div>';
        return;
    }
    
    container.innerHTML = messages.reverse().map(msg => `
        <div class="message-item ${msg.read ? '' : 'message-unread'}" onclick="viewMessage(${msg.id})">
            <div class="message-sender">${msg.sender}</div>
            <div>${msg.subject}</div>
            <div class="message-date">${msg.date}</div>
        </div>
    `).join('');
}

function viewMessage(id) {
    let messages = JSON.parse(localStorage.getItem('lk_messages') || '[]');
    const msg = messages.find(m => m.id === id);
    if (msg) {
        msg.read = true;
        localStorage.setItem('lk_messages', JSON.stringify(messages));
        alert(`От: ${msg.sender}\nТема: ${msg.subject}\nДата: ${msg.date}\n\nСообщение:\n${msg.body}`);
        loadMessages();
    }
}

function sendMessage() {
    const subject = document.getElementById('msg-subject')?.value;
    const body = document.getElementById('msg-body')?.value;
    if (!subject || !body) {
        alert('Заполните тему и текст сообщения');
        return;
    }
    
    let messages = JSON.parse(localStorage.getItem('lk_messages') || '[]');
    const newMsg = {
        id: Date.now(),
        sender: 'Вы',
        subject: subject,
        body: body,
        date: new Date().toLocaleString(),
        read: true
    };
    messages.push(newMsg);
    localStorage.setItem('lk_messages', JSON.stringify(messages));
    
    // Добавляем ответ от менеджера (имитация)
    setTimeout(() => {
        let adminMsg = {
            id: Date.now() + 1,
            sender: 'Менеджер Алексей Смирнов',
            subject: `Ответ на: ${subject}`,
            body: 'Здравствуйте! Ваше сообщение получено. Наш специалист свяжется с вами в ближайшее время.\n\nС уважением,\nОтдел продаж ООО «ТехноСтрой»',
            date: new Date().toLocaleString(),
            read: false
        };
        let msgs = JSON.parse(localStorage.getItem('lk_messages') || '[]');
        msgs.push(adminMsg);
        localStorage.setItem('lk_messages', JSON.stringify(msgs));
    }, 500);
    
    document.getElementById('msg-subject').value = '';
    document.getElementById('msg-body').value = '';
    alert('Сообщение отправлено! Менеджер ответит в ближайшее время.');
    loadMessages();
}

// ========== РАБОТА С РЕКЛАМАЦИЯМИ ==========
function submitClaim() {
    const orderNum = document.getElementById('claim-order')?.value;
    const product = document.getElementById('claim-product')?.value;
    const defect = document.getElementById('claim-defect')?.value;
    const description = document.getElementById('claim-desc')?.value;
    const requirement = document.getElementById('claim-requirement')?.value;
    
    if (!orderNum || !product || !description) {
        alert('Заполните обязательные поля (номер заказа, изделие, описание)');
        return;
    }
    
    let claims = JSON.parse(localStorage.getItem('lk_claims') || '[]');
    const newClaim = {
        id: Date.now(),
        orderNum: orderNum,
        product: product,
        defect: defect,
        description: description,
        requirement: requirement,
        date: new Date().toLocaleString(),
        status: 'Принята'
    };
    claims.push(newClaim);
    localStorage.setItem('lk_claims', JSON.stringify(claims));
    
    alert('Рекламация подана! Статус: Принята. Менеджер свяжется с вами.');
    document.getElementById('claim-form')?.reset();
    loadClaims();
}

function loadClaims() {
    const container = document.getElementById('claims-list');
    if (!container) return;
    
    let claims = JSON.parse(localStorage.getItem('lk_claims') || '[]');
    if (claims.length === 0) {
        container.innerHTML = '<div class="card" style="text-align:center;">У вас нет поданных рекламаций</div>';
        return;
    }
    
    container.innerHTML = claims.reverse().map(claim => `
        <div class="card" style="margin-bottom:15px;">
            <p><strong>№ заказа:</strong> ${claim.orderNum}</p>
            <p><strong>Изделие:</strong> ${claim.product}</p>
            <p><strong>Тип дефекта:</strong> ${claim.defect || 'Не указан'}</p>
            <p><strong>Описание:</strong> ${claim.description}</p>
            <p><strong>Требование:</strong> ${claim.requirement || 'Не указано'}</p>
            <p><strong>Дата подачи:</strong> ${claim.date}</p>
            <p><strong>Статус:</strong> <span class="status status-new">${claim.status}</span></p>
        </div>
    `).join('');
}

// ========== РАБОТА С ДОКУМЕНТАМИ ==========
function loadDocuments() {
    const container = document.getElementById('documents-list');
    if (!container) return;
    
    // Системные документы (от завода)
    const systemDocs = [
        { name: 'Сертификат соответствия ГОСТ', type: 'PDF', date: '01.03.2026', url: '#' },
        { name: 'Паспорт качества на плиты ПК', type: 'PDF', date: '15.03.2026', url: '#' },
        { name: 'Паспорт качества на блоки ФБС', type: 'PDF', date: '15.03.2026', url: '#' },
        { name: 'Схема сортировки ЖБИ', type: 'PDF', date: '10.02.2026', url: '#' }
    ];
    
    // Документы, загруженные пользователем
    let userDocs = JSON.parse(localStorage.getItem('lk_user_docs') || '[]');
    
    let html = '<h3 style="margin:20px 0 10px;">📄 Документы от завода</h3>';
    systemDocs.forEach(doc => {
        html += `<div class="card" style="margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
                    <div><strong>${doc.name}</strong><br><small>${doc.type} • ${doc.date}</small></div>
                    <a href="${doc.url}" class="btn" style="margin:0; padding:5px 15px;" onclick="alert('Скачивание документа: ${doc.name}'); return false;">📥 Скачать</a>
                 </div>`;
    });
    
    html += '<h3 style="margin:20px 0 10px;">📂 Мои документы</h3>';
    if (userDocs.length === 0) {
        html += '<p style="color:#4a5568;">Загруженные документы появятся здесь</p>';
    } else {
        userDocs.forEach((doc, idx) => {
            html += `<div class="card" style="margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
                        <div><strong>${doc.name}</strong><br><small>${doc.type} • ${doc.date}</small></div>
                        <button class="btn" style="margin:0; padding:5px 15px; background:#dc3545;" onclick="deleteDocument(${idx})">🗑 Удалить</button>
                     </div>`;
        });
    }
    
    container.innerHTML = html;
}

function uploadDocument() {
    const fileInput = document.getElementById('doc-upload');
    const file = fileInput.files[0];
    if (!file) {
        alert('Выберите файл для загрузки');
        return;
    }
    
    let userDocs = JSON.parse(localStorage.getItem('lk_user_docs') || '[]');
    userDocs.push({
        name: file.name,
        type: file.type.split('/').pop().toUpperCase(),
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('lk_user_docs', JSON.stringify(userDocs));
    
    alert(`Документ "${file.name}" загружен и отправлен менеджеру на проверку`);
    fileInput.value = '';
    loadDocuments();
}

function deleteDocument(index) {
    let userDocs = JSON.parse(localStorage.getItem('lk_user_docs') || '[]');
    userDocs.splice(index, 1);
    localStorage.setItem('lk_user_docs', JSON.stringify(userDocs));
    loadDocuments();
}

// ========== ОТПРАВКА СООБЩЕНИЯ МЕНЕДЖЕРУ ==========
function sendManagerMessage() {
    const message = prompt('Введите сообщение для вашего менеджера Алексея Смирнова:');
    if (message && message.trim()) {
        let messages = JSON.parse(localStorage.getItem('lk_messages') || '[]');
        messages.push({
            id: Date.now(),
            sender: 'Вы',
            subject: 'Сообщение менеджеру',
            body: message,
            date: new Date().toLocaleString(),
            read: true
        });
        localStorage.setItem('lk_messages', JSON.stringify(messages));
        
        // Имитация ответа менеджера
        setTimeout(() => {
            let reply = {
                id: Date.now() + 1,
                sender: 'Менеджер Алексей Смирнов',
                subject: 'Ответ на ваше сообщение',
                body: 'Здравствуйте! Спасибо за обращение. Я получил ваше сообщение и свяжусь с вами в ближайшее время для уточнения деталей.\n\nС уважением, Алексей',
                date: new Date().toLocaleString(),
                read: false
            };
            let msgs = JSON.parse(localStorage.getItem('lk_messages') || '[]');
            msgs.push(reply);
            localStorage.setItem('lk_messages', JSON.stringify(msgs));
        }, 1000);
        
        alert('Сообщение отправлено менеджеру!');
    }
}