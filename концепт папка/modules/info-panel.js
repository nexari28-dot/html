export const InfoPanel = {
    render(deal, stages, changeStageCallback) {
        const container = document.getElementById('col-info');
        if (!container) return;

        const html = `
            <div class="twitch-sidebar">
                <div class="twitch-header">
                    <div class="twitch-title">Информация о сделке</div>
                    <div class="twitch-close" id="close-info-panel"><i data-lucide="x" class="w-5 h-5"></i></div>
                </div>

                <!-- Tabs Navigation -->
                <div class="flex px-6 border-b border-gray-200 mb-4">
                    <button id="tab-btn-info" class="tab-btn active flex-1 py-2 text-sm font-medium border-b-2 transition text-center">
                        Инфо
                    </button>
                    <button id="tab-btn-files" class="tab-btn flex-1 py-2 text-sm font-medium border-b-2 transition text-center">
                        Файлы
                    </button>
                    <button id="tab-btn-history" class="tab-btn flex-1 py-2 text-sm font-medium border-b-2 transition text-center">
                        История
                    </button>
                </div>

                <div class="twitch-content">
                    
                    <!-- INFO TAB -->
                    <div id="tab-content-info" class="tab-content active">
                        <div class="twitch-block">
                            <div class="twitch-label">Название</div>
                            <div class="twitch-value">${deal.title}</div>
                        </div>

                        <div class="twitch-block">
                            <div class="twitch-label">Компания</div>
                            <div class="twitch-value">${deal.company}</div>
                            ${deal.inn ? `<div class="twitch-sub-value">ИНН: <span class="font-mono">${deal.inn}</span></div>` : ''}
                        </div>

                        <div class="twitch-divider"></div>

                        <div class="twitch-block">
                            <div class="twitch-label">Контактное лицо</div>
                            ${deal.contact ? `
                                <div class="mb-3">
                                    <div class="twitch-sub-value">Имя</div>
                                    <div class="twitch-value mb-2">${deal.contact.name}</div>
                                    
                                    <div class="flex gap-2 mb-4">
                                        <a href="tel:${deal.contact.phone}" class="flex-1 bg-blue-600 text-white h-8 rounded-md flex items-center justify-center gap-2 text-xs font-bold hover:bg-blue-700 transition decoration-none">
                                            <i data-lucide="phone" class="w-3.5 h-3.5"></i> Позвонить
                                        </a>
                                        <a href="mailto:${deal.contact.email}" class="flex-1 bg-white border border-gray-300 text-slate-700 h-8 rounded-md flex items-center justify-center gap-2 text-xs font-bold hover:bg-gray-50 transition decoration-none">
                                            <i data-lucide="mail" class="w-3.5 h-3.5"></i> Написать
                                        </a>
                                    </div>

                                    <div class="twitch-block mb-0">
                                        <div class="twitch-label">Этап</div>
                                        <select class="twitch-select" id="stage-select">
                                            ${stages.map(s => `<option value="${s.id}" ${s.id === deal.stage ? 'selected' : ''}>${s.name}</option>`).join('')}
                                        </select>
                                    </div>
                                </div>

                                <div class="mb-2">
                                    <div class="twitch-sub-value">Email</div>
                                    <a href="mailto:${deal.contact.email}" class="twitch-link text-sm">${deal.contact.email}</a>
                                </div>
                                <div>
                                    <div class="twitch-sub-value">Телефон</div>
                                    <a href="tel:${deal.contact.phone}" class="twitch-link text-sm">${deal.contact.phone}</a>
                                </div>
                            ` : '<div class="twitch-sub-value">Нет контактов</div>'}
                        </div>

                        <div class="twitch-divider"></div>

                        <div class="twitch-block">
                            <div class="twitch-label">Дата создания</div>
                            <div class="twitch-value">${deal.date}</div>
                        </div>

                        <button class="twitch-btn mb-6">
                            <i data-lucide="pen-line" class="w-4 h-4"></i> Редактировать сделку
                        </button>
                    </div>

                    <!-- FILES TAB -->
                    <div id="tab-content-files" class="tab-content hidden">
                        <div class="text-center text-gray-400 py-8 text-sm">
                            <i data-lucide="file" class="w-8 h-8 mx-auto mb-2 opacity-50"></i>
                            Нет файлов
                        </div>
                    </div>

                    <!-- HISTORY TAB -->
                    <div id="tab-content-history" class="tab-content hidden">
                        <div class="text-center text-gray-400 py-8 text-sm">
                            <i data-lucide="history" class="w-8 h-8 mx-auto mb-2 opacity-50"></i>
                            История пуста
                        </div>
                    </div>

                </div>
            </div>
        `;

        container.innerHTML = html;

        // Listeners
        document.getElementById('close-info-panel').addEventListener('click', () => {
            container.style.width = '0px';
        });

        const stageSelect = document.getElementById('stage-select');
        if (stageSelect) {
            stageSelect.addEventListener('change', (e) => {
                changeStageCallback(deal.id, e.target.value);
            });
        }

        // Tab Switching Logic
        const tabs = ['info', 'files', 'history'];
        tabs.forEach(tab => {
            const btn = document.getElementById(`tab-btn-${tab}`);
            btn.addEventListener('click', () => {
                // Deactivate all
                tabs.forEach(t => {
                    document.getElementById(`tab-btn-${t}`).classList.remove('active');
                    document.getElementById(`tab-content-${t}`).classList.remove('active');
                    document.getElementById(`tab-content-${t}`).classList.add('hidden');
                });
                // Activate clicked
                btn.classList.add('active');
                const content = document.getElementById(`tab-content-${tab}`);
                content.classList.add('active');
                content.classList.remove('hidden');
            });
        });

        if (window.lucide) window.lucide.createIcons();
    }
};
