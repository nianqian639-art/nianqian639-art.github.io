const switcher = document.querySelector('.lang-switch');
document.querySelector('#year').textContent = new Date().getFullYear();

switcher.addEventListener('click', () => {
  const english = document.body.classList.toggle('english');
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  document.title = english ? 'Daniel Haoyu Chen' : '陈颢予 · Daniel Haoyu Chen';
});
