const $=id=>document.getElementById(id);
$('user').value=localStorage.getItem('ak_user')||'';
$('login').onsubmit=e=>{e.preventDefault();const u=$('user').value.trim();
if(['admin','admin@example.com'].includes(u)&&$('pass').value==='admin123'){$('remember').checked?localStorage.setItem('ak_user',u):localStorage.removeItem('ak_user');sessionStorage.setItem('ak_in','1');location.href='../admin/dashboard.html'}
else $('msg').textContent='Wrong username or password. Use the demo details above.'};
$('forgot').onclick=()=>$('msg').textContent='Demo only: the password is admin123.';
