document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. 加載動畫控制 (Loading Animation)
    // ==========================================
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1200); // 模擬加載 1.2 秒後淡出

    // ==========================================
    // 2. 多頁面切換系統 (SPA 核心邏輯)
    // ==========================================
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.page-section');

    window.switchPage = function(targetPageId) {
        sections.forEach(section => {
            section.classList.remove('active');
            if(section.id === targetPageId) {
                section.classList.add('active');
            }
        });
        // 同步更換導覽列高亮狀態
        navItems.forEach(item => {
            item.classList.remove('active');
            if(item.getAttribute('data-target') === targetPageId) {
                item.classList.add('active');
            }
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = item.getAttribute('data-target');
            switchPage(target);
        });
    });

    // ==========================================
    // 3. 會員登入彈窗控制
    // ==========================================
    const loginTrigger = document.getElementById('login-trigger-btn');
    const loginModal = document.getElementById('login-modal');
    const closeModal = document.querySelector('.close-modal');
    const loginForm = document.getElementById('login-form');

    loginTrigger.addEventListener('click', () => loginModal.classList.add('active'));
    closeModal.addEventListener('click', () => loginModal.classList.remove('active'));
    
    // 點擊彈窗外部關閉
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) loginModal.classList.remove('active');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('尊榮會員登入成功！迎回府邸。');
        loginTrigger.innerText = "您好，尊貴會員";
        loginModal.classList.remove('active');
    });

    // ==========================================
    // 4. 購物車核心計算邏輯 (流暢互動)
    // ==========================================
    const productCards = document.querySelectorAll('.product-item-card');
    const cartList = document.getElementById('cart-list');
    const grandTotalSpan = document.getElementById('grand-total');
    const checkoutAction = document.getElementById('checkout-action');

    let cartData = {}; // 紀錄各商品當前購買數量

    productCards.forEach(card => {
        const productId = card.getAttribute('data-id');
        const price = parseInt(card.getAttribute('data-price'));
        const title = card.querySelector('.product-info h3').innerText.split(' ── ')[1] || card.querySelector('.product-info h3').innerText;
        const minusBtn = card.querySelector('.minus');
        const plusBtn = card.querySelector('.plus');
        const qtyInput = card.querySelector('.qty-input');

        // 增加數量
        plusBtn.addEventListener('click', () => {
            let currentQty = parseInt(qtyInput.value);
            currentQty++;
            qtyInput.value = currentQty;
            updateCart(productId, currentQty, price, title);
        });

        // 減少數量
        minusBtn.addEventListener('click', () => {
            let currentQty = parseInt(qtyInput.value);
            if (currentQty > 0) {
                currentQty--;
                qtyInput.value = currentQty;
                updateCart(productId, currentQty, price, title);
            }
        });
    });

    function updateCart(id, qty, price, name) {
        if (qty === 0) {
            delete cartData[id];
        } else {
            cartData[id] = { name, qty, price, total: qty * price };
        }
        renderCart();
    }

    function renderCart() {
        cartList.innerHTML = '';
        let grandTotal = 0;
        const keys = Object.keys(cartData);

        if (keys.length === 0) {
            cartList.innerHTML = '<p class="empty-msg">尚未選擇任何珍饈作品</p>';
            grandTotalSpan.innerText = 'NT$ 0';
            return;
        }

        keys.forEach(key => {
            const item = cartData[key];
            grandTotal += item.total;

            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <span>${item.name} x ${item.qty}</span>
                <span>NT$ ${item.total}</span>
            `;
            cartList.appendChild(row);
        });

        grandTotalSpan.innerText = `NT$ ${grandTotal}`;
    }

    // 送出訂單確認
    checkoutAction.addEventListener('click', () => {
        if (Object.keys(cartData).length === 0) {
            alert('您的購物清單空空如也，請先挑選喜愛的御點。');
            return;
        }
        alert('感謝您的訂購！「龍涎香」工作坊已收到您的珍饈訂單，我們將由專人與您聯繫確認配送細節。');
        // 重設清單
        cartData = {};
        document.querySelectorAll('.qty-input').forEach(input => input.value = 0);
        renderCart();
    });
});