// 카드 상호작용 JavaScript
let currentData = null;
let currentCategory = null;
let currentQuestionIndex = 0;
let allQuestions = [];
let isAnimating = false;

// 카드 초기화 함수
function initializeCards(data) {
    currentData = data;
    
    // 하단 메뉴바 이벤트 리스너
    const homeBtn = document.getElementById('home-btn');
    const categoryBtn = document.getElementById('category-btn');
    const shuffleMenuBtn = document.getElementById('shuffle-menu-btn');
    const infoBtn = document.getElementById('info-btn');
    
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            window.location.href = '../index.html';
        });
    }
    
    if (categoryBtn) {
        categoryBtn.addEventListener('click', () => {
            document.getElementById('category-modal').classList.add('show');
        });
    }
    
    if (shuffleMenuBtn) {
        shuffleMenuBtn.addEventListener('click', shuffleQuestions);
    }
    
    if (infoBtn) {
        infoBtn.addEventListener('click', () => {
            // 정보 페이지로 이동하거나 모달 표시
            alert('비전 질문 탐험카드 v1.0');
        });
    }
    
    // 카테고리 모달 이벤트
    const closeModal = document.getElementById('close-modal');
    const categoryModal = document.getElementById('category-modal');
    const modalCategories = document.querySelectorAll('.modal-category');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            categoryModal.classList.remove('show');
        });
    }
    
    if (categoryModal) {
        categoryModal.addEventListener('click', (e) => {
            if (e.target === categoryModal) {
                categoryModal.classList.remove('show');
            }
        });
    }
    
    modalCategories.forEach(button => {
        button.addEventListener('click', function() {
            if (!isAnimating) {
                selectCategory(this.getAttribute('data-category'));
                categoryModal.classList.remove('show');
            }
        });
    });
    
    // 스와이프 기능 추가
    addSwipeListeners();
    
    // 키보드 네비게이션
    document.addEventListener('keydown', handleKeyNavigation);
    
    // 첫 번째 카테고리 자동 선택
    selectCategory('자기 발견');
}

// 카테고리 선택 함수
function selectCategory(categoryName) {
    const category = currentData.categories.find(cat => cat.name === categoryName);
    if (category) {
        currentCategory = category;
        // 20개 질문 중 랜덤하게 5개 선택
        const shuffled = [...category.questions].sort(() => Math.random() - 0.5);
        allQuestions = shuffled.slice(0, 5);
        currentQuestionIndex = 0;
        updateCard();
        updateCardStyle(categoryName);
    }
}

// 카드 업데이트 함수
function updateCard() {
    if (isAnimating) return;
    
    const card = document.getElementById('question-card');
    const questionText = document.getElementById('question-text');
    const categoryLabel = document.getElementById('category-label');
    const cardCount = document.getElementById('card-count');
    
    isAnimating = true;
    card.classList.add('flipping');
    
    setTimeout(() => {
        // 질문 텍스트 포맷팅 - 짧은 질문은 자동으로 줄바꿈
        const questionString = allQuestions[currentQuestionIndex];
        let formattedQuestion = questionString;
        
        // 질문이 20자 이하이고 띄어쓰기가 있으면 자동 줄바꿈
        if (questionString.length <= 20 && questionString.includes(' ')) {
            const words = questionString.split(' ');
            if (words.length === 3) {
                formattedQuestion = words.join('<br>');
            } else if (words.length === 2) {
                formattedQuestion = words.join('<br>');
            }
        }
        
        questionText.innerHTML = formattedQuestion;
        categoryLabel.textContent = currentCategory.name;
        cardCount.textContent = `${currentQuestionIndex + 1}/${allQuestions.length}`;
        
        setTimeout(() => {
            card.classList.remove('flipping');
            isAnimating = false;
        }, 300);
    }, 300);
}

// 카드 스타일 업데이트
function updateCardStyle(categoryName) {
    const card = document.getElementById('question-card');
    const colorMap = {
        '자기 발견': 'yellow',
        '소명 탐구': 'red',
        '관계 형성': 'blue',
        '은사 탐색': 'green',
        '미래 계획': 'purple',
        '영적 완성': 'white'
    };
    
    // 모든 색상 클래스 제거
    Object.values(colorMap).forEach(color => {
        card.classList.remove(`${color}-card`);
    });
    
    // 새 색상 클래스 추가
    const newColor = colorMap[categoryName];
    if (newColor) {
        card.classList.add(`${newColor}-card`);
    }
}

// 이전 질문
function previousQuestion() {
    if (isAnimating) return;
    
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        updateCard();
    }
}

// 다음 질문
function nextQuestion() {
    if (isAnimating) return;
    
    if (currentQuestionIndex < allQuestions.length - 1) {
        currentQuestionIndex++;
        updateCard();
    }
}

// 질문 셔플 - 새로운 5개 선택
function shuffleQuestions() {
    if (isAnimating) return;
    
    // 현재 카테고리에서 다시 랜덤하게 5개 선택
    const shuffled = [...currentCategory.questions].sort(() => Math.random() - 0.5);
    allQuestions = shuffled.slice(0, 5);
    currentQuestionIndex = 0;
    updateCard();
}

// 스와이프 기능
function addSwipeListeners() {
    const card = document.getElementById('question-card');
    let touchStartX = 0;
    let touchEndX = 0;
    let isDragging = false;
    
    card.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        isDragging = true;
    }, { passive: true });
    
    card.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        
        const currentX = e.touches[0].clientX;
        const diffX = currentX - touchStartX;
        
        // 드래그 중 카드 이동 효과
        if (Math.abs(diffX) > 10) {
            card.style.transform = `translateX(${diffX * 0.3}px) rotateY(${diffX * 0.1}deg)`;
        }
    }, { passive: true });
    
    card.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        
        touchEndX = e.changedTouches[0].clientX;
        isDragging = false;
        
        // 카드 원위치
        card.style.transform = '';
        
        handleSwipe();
    });
    
    // 마우스 이벤트 (데스크톱)
    let mouseStartX = 0;
    let isMouseDragging = false;
    
    card.addEventListener('mousedown', (e) => {
        mouseStartX = e.clientX;
        isMouseDragging = true;
        card.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isMouseDragging) return;
        
        const diffX = e.clientX - mouseStartX;
        
        if (Math.abs(diffX) > 10) {
            card.style.transform = `translateX(${diffX * 0.3}px) rotateY(${diffX * 0.1}deg)`;
        }
    });
    
    document.addEventListener('mouseup', (e) => {
        if (!isMouseDragging) return;
        
        const mouseEndX = e.clientX;
        isMouseDragging = false;
        card.style.cursor = 'grab';
        card.style.transform = '';
        
        const diffX = mouseEndX - mouseStartX;
        
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                previousQuestion();
            } else {
                nextQuestion();
            }
        }
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchEndX - touchStartX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 오른쪽 스와이프 - 이전 질문
                previousQuestion();
            } else {
                // 왼쪽 스와이프 - 다음 질문
                nextQuestion();
            }
        }
    }
}

// 키보드 네비게이션
function handleKeyNavigation(e) {
    switch(e.key) {
        case 'ArrowLeft':
            previousQuestion();
            break;
        case 'ArrowRight':
            nextQuestion();
            break;
        case ' ':
        case 'Space':
            e.preventDefault();
            shuffleQuestions();
            break;
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
            const index = parseInt(e.key) - 1;
            const buttons = document.querySelectorAll('.category-button');
            if (buttons[index]) {
                buttons[index].click();
            }
            break;
    }
}

// 터치 디바이스 최적화
function optimizeForTouch() {
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // 터치 피드백 개선
        const buttons = document.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('touchstart', function() {
                this.classList.add('touching');
            });
            
            button.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('touching');
                }, 100);
            });
        });
    }
}

// 초기화 시 터치 최적화 실행
document.addEventListener('DOMContentLoaded', optimizeForTouch);