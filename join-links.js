// Set this to the opt-in URL confirmed on the published closed track.
const closedTestOptIn = 'https://play.google.com/apps/testing/com.sundaybuddy.bomb';

function validateLink(value, origin, pathPrefix) {
  try {
    const url = new URL(value);
    if (url.origin === origin && url.pathname.startsWith(pathPrefix) && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return '';
  }
  return '';
}

function enableLink(id, address) {
  const link = document.getElementById(`${id}-link`);
  link.href = address;
  link.hidden = false;
  document.getElementById(`${id}-pending`).hidden = true;
}

const optIn = validateLink(closedTestOptIn, 'https://play.google.com', '/apps/testing/');

if (optIn) {
  enableLink('test', optIn);
  enableLink('install', 'https://play.google.com/store/apps/details?id=com.sundaybuddy.bomb');
  document.getElementById('join-status').textContent =
    '비공개 테스트에 참여할 수 있습니다. 그룹 가입, 테스트 참여, 설치에 같은 Google 계정을 사용해 주세요.';
}
