// URL에서 초대 코드 추출
function getInviteCodeFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('code');
}

// 초대 코드를 localStorage에 저장
function saveInviteCode(code) {
    if (code) {
        localStorage.setItem('talkbuddy_invite_code', code);
        // 초대 받은 시간도 저장
        localStorage.setItem('talkbuddy_invite_timestamp', Date.now().toString());
        return true;
    }
    return false;
}

// 초대 코드 처리
function handleInviteCode() {
    const inviteCode = getInviteCodeFromURL();
    const inviteMessage = document.getElementById('invite-message');
    const inviteStatus = document.getElementById('invite-status');
    const loginLink = document.getElementById('login-link');
    const exploreLink = document.getElementById('explore-link');

    if (inviteCode) {
        // 초대 코드가 있으면 저장
        if (saveInviteCode(inviteCode)) {
            if (inviteMessage) {
                inviteMessage.textContent = '친구의 초대를 받았습니다!';
            }
            if (inviteStatus) {
                inviteStatus.textContent = '초대 코드가 저장되었습니다. 로그인하여 챌린지에 참여하세요!';
                inviteStatus.hidden = false;
                inviteStatus.classList.add('success');
            }
            
            // 로그인 링크에 초대 코드 정보 추가 (선택사항)
            if (loginLink) {
                loginLink.href = `login.html?invite=${inviteCode}`;
            }
        } else {
            if (inviteStatus) {
                inviteStatus.textContent = '초대 코드 저장에 실패했습니다.';
                inviteStatus.hidden = false;
                inviteStatus.classList.add('error');
            }
        }
    } else {
        // 초대 코드가 없으면 안내 메시지
        if (inviteMessage) {
            inviteMessage.textContent = 'Talk Buddy에 오신 것을 환영합니다!';
        }
        if (inviteStatus) {
            inviteStatus.textContent = '초대 링크가 올바르지 않습니다.';
            inviteStatus.hidden = false;
            inviteStatus.classList.add('error');
        }
    }
}

// 페이지 로드 시 초대 코드 처리
document.addEventListener('DOMContentLoaded', () => {
    handleInviteCode();
});

// 로그인 링크 클릭 시 초대 코드 정보 전달
const loginLink = document.getElementById('login-link');
if (loginLink) {
    loginLink.addEventListener('click', (e) => {
        const inviteCode = getInviteCodeFromURL() || localStorage.getItem('talkbuddy_invite_code');
        if (inviteCode) {
            // 초대 코드가 있으면 로그인 페이지로 전달
            loginLink.href = `login.html?invite=${inviteCode}`;
        }
    });
}



