// 메인 페이지 JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // 페이지 전환 애니메이션
    const ageButtons = document.querySelectorAll('.age-button');
    
    ageButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 클릭 효과 추가
            this.style.transform = 'scale(0.95)';
            
            // 페이지 전환
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 150);
        });
        
        // 호버 효과 복원
        button.addEventListener('transitionend', function() {
            this.style.transform = '';
        });
    });
    
    // 스크롤 애니메이션
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 관찰할 요소들
    const animatedElements = document.querySelectorAll('.age-button, .how-to-use li');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // 터치 디바이스 감지
    function isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
    
    // 터치 디바이스에서 호버 효과 비활성화
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }
    
    // 페이지 로드 완료 시 로딩 화면 숨기기
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});