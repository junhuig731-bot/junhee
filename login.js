// DOM이 완전히 로드된 후 실행
function initLogin() {
    const loginForm = document.getElementById('login-form');
    const loginEmail = document.getElementById('login-email');
    const loginMessage = document.getElementById('login-message');

    if (!loginForm || !loginEmail || !loginMessage) {
        console.error('로그인 폼 요소를 찾을 수 없습니다.');
        return;
    }

    // URL에서 초대 코드 확인
    function getInviteCodeFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('invite');
    }

    // 초대 코드가 있으면 표시
    const inviteCode = getInviteCodeFromURL() || localStorage.getItem('talkbuddy_invite_code');
    if (inviteCode) {
        // 초대 코드를 localStorage에 저장 (아직 저장되지 않았다면)
        if (!localStorage.getItem('talkbuddy_invite_code')) {
            localStorage.setItem('talkbuddy_invite_code', inviteCode);
            localStorage.setItem('talkbuddy_invite_timestamp', Date.now().toString());
        }
        
        // 초대 메시지 표시
        loginMessage.textContent = '친구의 초대를 받았습니다! 로그인하여 챌린지에 참여하세요.';
        loginMessage.hidden = false;
        loginMessage.classList.add('success');
    }

    function showLoginMessage(text, type = 'success') {
        loginMessage.textContent = text;
        loginMessage.hidden = false;
        loginMessage.className = `login-message ${type}`;
    }

    function extractDisplayName(email) {
        const [localPart, domainPart] = email.split('@');
        if (!domainPart) return localPart;

        if (domainPart === '.com') {
            return localPart;
        }

        if (domainPart.endsWith('.com')) {
            const stripped = domainPart.slice(0, -4);
            return stripped ? `${localPart}@${stripped}` : localPart;
        }

        return `${localPart}@${domainPart}`;
    }

    // 이메일 유효성 검사 함수
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // 폼 제출 이벤트 리스너 등록
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        const email = loginEmail.value.trim();
        
        // 이메일 입력 확인
        if (email.length === 0) {
            showLoginMessage('이메일을 입력해주세요.', 'error');
            loginEmail.focus();
            return;
        }

        // 이메일 형식 검증
        if (!isValidEmail(email)) {
            showLoginMessage('올바른 이메일 형식을 입력해주세요.', 'error');
            loginEmail.focus();
            return;
        }

        const displayName = extractDisplayName(email);

        // 초대 코드가 있으면 처리
        const currentInviteCode = getInviteCodeFromURL() || localStorage.getItem('talkbuddy_invite_code');
        if (currentInviteCode) {
            localStorage.setItem('talkbuddy_invite_code', currentInviteCode);
            localStorage.setItem('talkbuddy_invite_used', 'true');
            localStorage.setItem('talkbuddy_invite_used_at', Date.now().toString());
        }

        // 폼 비활성화
        loginForm.classList.add('is-disabled');
        loginEmail.disabled = true;
        const submitButton = loginForm.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = '로그인 중...';
        }

        // 로그인 상태 저장 (순서 중요: display_name 먼저, 그 다음 logged_in)
        localStorage.setItem('talkbuddy_display_name', displayName);
        localStorage.setItem('talkbuddy_logged_in', 'true');
        localStorage.setItem('talkbuddy_login_timestamp', Date.now().toString());

        // localStorage 저장이 완료된 후 페이지 이동
        // 약간의 지연을 두어 localStorage 저장이 확실히 완료되도록 함
        setTimeout(function() {
            window.location.href = 'index.html?logged_in=true';
        }, 50);
    });
}

// DOM이 로드되면 초기화
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLogin);
} else {
    // 이미 로드된 경우 즉시 실행
    initLogin();
}
