/* ==========================================================================
   24001010513 孙立豪 高级网页设计I 期末项目
   登录 / 注册页脚本 auth.js
   Tab 切换 / 密码显隐 / 验证码倒计时 / 表单校验 / 头像上传 / 密码强度
   ========================================================================== */
(function () {
    'use strict';

    var isLoginPage = !!document.getElementById('sunPwdForm');
    var isRegPage = !!document.getElementById('sunRegisterForm');

    /* ========== 登录页：Tab 切换（密码登录 / 验证码登录） ========== */
    if (isLoginPage) {
        var tabs = $$sun('.sun_auth_tab');
        var pwdForm = $sun('#sunPwdForm');
        var codeForm = $sun('#sunCodeForm');

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                tabs.forEach(function (t) { t.classList.remove('on'); });
                tab.classList.add('on');
                var which = tab.getAttribute('data-tab');
                pwdForm.hidden = (which !== 'pwd');
                codeForm.hidden = (which !== 'code');
            });
        });

        /* 密码显隐切换 */
        var togglePwd = $sun('#sunTogglePwd');
        if (togglePwd) {
            togglePwd.addEventListener('click', function () {
                var input = $sun('#sunPwdPassword');
                var isPwd = input.type === 'password';
                input.type = isPwd ? 'text' : 'password';
                togglePwd.setAttribute('aria-label', isPwd ? '隐藏密码' : '显示密码');
            });
        }

        /* 忘记密码 */
        var forgetLink = $sun('#sunForgetLink');
        if (forgetLink) {
            forgetLink.addEventListener('click', function () {
                sunToast('请联系客服重置密码（演示）');
            });
        }

        /* 密码登录提交：真实调用后端 /api/slh_login，登录成功后跳主页面 sun.html */
        if (pwdForm) {
            pwdForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var account = $sun('#sunPwdPhone').value.trim();
                var password = $sun('#sunPwdPassword').value;
                var agreed = $sun('#sunAgreeLogin').checked;

                if (!account) return sunToast('请输入手机号或用户名');
                if (!password) return sunToast('请输入密码');
                if (!agreed) return sunToast('请先同意用户协议和隐私政策');

                sunToast('登录中…');
                slhApi('slh_login', { method: 'POST', body: { phone: account, password: password } })
                    .then(function (data) {
                        // 保存登录态：token + 用户信息，刷新页面仍保持登录
                        localStorage.setItem('slh_token', data.token);
                        localStorage.setItem('slh_user', JSON.stringify({ id: data.id, name: data.name, phone: data.phone, avatar: data.avatar }));
                        sunToast('登录成功，正在进入首页…');
                        setTimeout(function () { window.location.href = 'sun.html'; }, 700);
                    })
                    .catch(function (err) {
                        sunToast(err.message || '登录失败，请检查账号密码');
                    });
            });
        }

        /* 验证码登录提交（演示）：通过校验后同样跳主页面 sun.html */
        if (codeForm) {
            codeForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var phone = $sun('#sunCodePhone').value.trim();
                var code = $sun('#sunCodeInput').value.trim();
                var agreed = $sun('#sunAgreeLogin').checked;

                if (!/^1\d{10}$/.test(phone)) return sunToast('请输入正确的手机号');
                if (!code) return sunToast('请输入验证码');
                if (!agreed) return sunToast('请先同意用户协议和隐私政策');

                sunToast('登录成功，正在进入首页…');
                setTimeout(function () {
                    window.location.href = 'sun.html';
                }, 900);
            });
        }

        /* 第三方登录 */
        ['#sunWechatLogin', '#sunQqLogin', '#sunAppleLogin'].forEach(function (sel) {
            var el = $sun(sel);
            if (el) el.addEventListener('click', function () {
                sunToast('第三方登录（演示）');
            });
        });
    }

    /* ========== 验证码倒计时（登录 & 注册共用） ========== */
    function bindSendCode(btnId, phoneId) {
        var btn = $sun('#' + btnId);
        if (!btn) return;
        var timer = null;
        var countdown = 60;

        btn.addEventListener('click', function () {
            var phone = $sun('#' + phoneId).value.trim();
            if (!/^1\d{10}$/.test(phone)) {
                sunToast('请先输入正确的手机号');
                return;
            }
            if (btn.disabled) return;

            sunToast('验证码已发送（演示）');
            btn.disabled = true;
            timer = setInterval(function () {
                btn.textContent = countdown + 's 后重发';
                countdown--;
                if (countdown < 0) {
                    clearInterval(timer);
                    btn.disabled = false;
                    btn.textContent = '获取验证码';
                    countdown = 60;
                }
            }, 1000);
        });
    }
    bindSendCode('sunSendCode', 'sunCodePhone');
    bindSendCode('sunRegSendCode', 'sunRegPhone');

    /* ========== 注册页逻辑 ========== */
    if (isRegPage) {
        /* 头像上传预览 */
        var avatarInput = $sun('#sunAvatarInput');
        var avatarPreview = $sun('#sunAvatarPreview');
        if (avatarInput && avatarPreview) {
            avatarInput.addEventListener('change', function () {
                var file = avatarInput.files && avatarInput.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function (e) {
                    var oldImg = avatarPreview.querySelector('img');
                    if (oldImg) oldImg.remove();
                    var svg = avatarPreview.querySelector('svg');
                    if (svg) svg.remove();
                    var img = document.createElement('img');
                    img.src = e.target.result;
                    avatarPreview.appendChild(img);
                    avatarPreview.style.borderStyle = 'solid';
                };
                reader.readAsDataURL(file);
            });
        }

        /* 密码显隐 */
        var regToggle = $sun('#sunRegTogglePwd');
        if (regToggle) {
            regToggle.addEventListener('click', function () {
                var input = $sun('#sunRegPassword');
                var isPwd = input.type === 'password';
                input.type = isPwd ? 'text' : 'password';
                regToggle.setAttribute('aria-label', isPwd ? '隐藏密码' : '显示密码');
            });
        }

        /* 密码强度检测 */
        var pwdInput = $sun('#sunRegPassword');
        var strengthBar = $sun('#sunPwdStrength');
        if (pwdInput && strengthBar) {
            pwdInput.addEventListener('input', function () {
                var v = pwdInput.value;
                var level = 0;
                if (v.length >= 6) level++;
                if (/[A-Z]/.test(v) || /\d/.test(v)) level++;
                if (/[^A-Za-z0-9]/.test(v)) level++;
                strengthBar.className = 'sun_auth_pwd_strength' + (level ? ' s' + level : '');
            });
        }

        /* 注册提交：真实调用后端 /api/slh_register，成功后跳登录页 */
        var regForm = $sun('#sunRegisterForm');
        if (regForm) {
            regForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var phone = $sun('#sunRegPhone').value.trim();
                var code = $sun('#sunRegCode').value.trim();
                var nick = $sun('#sunRegNick').value.trim();
                var pwd = $sun('#sunRegPassword').value;
                var pwd2 = $sun('#sunRegPassword2').value;
                var agreed = $sun('#sunAgreeRegister').checked;

                if (!/^1\d{10}$/.test(phone)) return sunToast('请输入正确的手机号');
                if (!code) return sunToast('请输入验证码');
                if (nick.length < 2) return sunToast('昵称至少2个字符');
                if (pwd.length < 6) return sunToast('密码至少6位');
                if (pwd !== pwd2) return sunToast('两次输入的密码不一致');
                if (!agreed) return sunToast('请先同意用户协议和隐私政策');

                sunToast('注册中…');
                slhApi('slh_register', { method: 'POST', body: { phone: phone, name: nick, password: pwd } })
                    .then(function () {
                        sunToast('注册成功，即将跳转登录…');
                        setTimeout(function () { window.location.href = 'login.html'; }, 1000);
                    })
                    .catch(function (err) {
                        sunToast(err.message || '注册失败，请重试');
                    });
            });
        }
    }
})();
