// Navigation between views
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const views = document.querySelectorAll('.view');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const viewName = item.dataset.view;

            if (viewName === 'logout') {
                if (confirm('Вы уверены, что хотите выйти?')) {
                    alert('Выход выполнен');
                }
                return;
            }

            // Update menu
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');

            // Update views
            views.forEach(v => v.classList.remove('active'));
            const targetView = document.getElementById(`${viewName}-view`);
            if (targetView) {
                targetView.classList.add('active');
            }
        });
    });

    // Tab switching in history view
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // Here you would load different content based on tab
        });
    });

    // Simulate timer countdown
    const timerElement = document.querySelector('.timer-text');
    if (timerElement) {
        let seconds = 45 * 60 + 23; // 45 minutes 23 seconds
        setInterval(() => {
            seconds--;
            if (seconds < 0) seconds = 0;
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            timerElement.textContent = `${mins}м ${secs}с`;
        }, 1000);
    }

    // Answer submission simulation
    const submitBtn = document.querySelector('.submit-btn');
    const answerInput = document.querySelector('.answer-input');
    
    if (submitBtn && answerInput) {
        submitBtn.addEventListener('click', () => {
            if (answerInput.value.trim()) {
                alert('Ответ отправлен!');
                answerInput.value = '';
                // Show submitted answer - DISCO STYLE!
                const answerSection = document.querySelector('.answer-section');
                if (answerSection) {
                    const answerText = answerInput.value;
                    answerSection.innerHTML = `
                        <div style="
                            padding: 1.5rem; 
                            background: linear-gradient(135deg, rgba(0, 255, 0, 0.3) 0%, rgba(0, 255, 255, 0.3) 100%);
                            border: 3px solid #00ff00;
                            border-radius: 0.75rem;
                            box-shadow: 0 0 20px rgba(0, 255, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2);
                            animation: discoGlow 2s ease-in-out infinite;
                        ">
                            <p style="
                                color: #ffff00; 
                                font-weight: 900; 
                                margin-bottom: 0.75rem;
                                text-shadow: 0 0 10px #ffff00, 0 0 20px #ffff00;
                                font-size: 1.1rem;
                                letter-spacing: 1px;
                            ">✨ ВАШ ОТВЕТ ОТПРАВЛЕН! ✨</p>
                            <p style="
                                color: #ffffff; 
                                font-weight: 700;
                                text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
                                line-height: 1.6;
                            ">${answerText}</p>
                        </div>
                    `;
                }
            }
        });
    }

    // Vote button simulation
    const voteButtons = document.querySelectorAll('.vote-btn');
    voteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent === 'Голосовать') {
                btn.textContent = '✓';
                btn.style.background = '#10b981';
                btn.disabled = true;
                
                // Update vote count
                const votesNumber = btn.closest('.answer-votes').querySelector('.votes-number');
                if (votesNumber) {
                    const currentVotes = parseInt(votesNumber.textContent);
                    votesNumber.textContent = currentVotes + 1;
                }
            }
        });
    });

    // Show voting section button (for demo) - DISCO STYLE!
    const showVotingBtn = document.createElement('button');
    showVotingBtn.textContent = '🎉 ДИСКО РЕЖИМ! 🎉';
    showVotingBtn.style.cssText = `
        position: fixed; 
        top: 10px; 
        right: 10px; 
        padding: 0.75rem 1.5rem; 
        background: linear-gradient(135deg, #ec4899 0%, #3b82f6 50%, #fde047 100%);
        background-size: 200% 200%;
        color: #000000; 
        border: 3px solid #ffffff;
        border-radius: 0.75rem; 
        cursor: pointer; 
        z-index: 1000;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 2px;
        box-shadow: 0 0 15px rgba(236, 72, 153, 0.5), 0 0 30px rgba(59, 130, 246, 0.35);
        animation: discoBg 2s ease infinite;
        font-family: 'Orbitron', sans-serif;
    `;
    showVotingBtn.addEventListener('click', () => {
        const answerSection = document.querySelector('.answer-section');
        const votingSection = document.querySelector('.voting-section');
        if (answerSection && votingSection) {
            answerSection.style.display = 'none';
            votingSection.style.display = 'block';
        }
    });
    showVotingBtn.addEventListener('mouseenter', () => {
        showVotingBtn.style.transform = 'scale(1.1)';
        showVotingBtn.style.boxShadow = '0 0 25px rgba(236, 72, 153, 0.7), 0 0 50px rgba(59, 130, 246, 0.5)';
    });
    showVotingBtn.addEventListener('mouseleave', () => {
        showVotingBtn.style.transform = 'scale(1)';
        showVotingBtn.style.boxShadow = '0 0 15px rgba(236, 72, 153, 0.5), 0 0 30px rgba(59, 130, 246, 0.35)';
    });
    document.body.appendChild(showVotingBtn);
});

