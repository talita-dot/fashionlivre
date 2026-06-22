const slides = document.querySelectorAll(".collection-slide");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentSlide = 0;

/* MOSTRAR SLIDE */

function showSlide(index){

    slides.forEach((slide) => {
        slide.style.display = "none";
        slide.classList.remove("active");
    });

    slides[index].style.display = "flex";
    slides[index].classList.add("active");

}

/* INICIAR */

showSlide(currentSlide);

/* BOTÃO PRÓXIMO */

nextBtn.addEventListener("click", () => {

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

});

/* BOTÃO ANTERIOR */

prevBtn.addEventListener("click", () => {

    currentSlide--;

    if(currentSlide < 0){
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

});

/* AUTOPLAY */

setInterval(() => {
    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);
}, 6000);

const entranceScreen = document.getElementById("entranceScreen");

if (entranceScreen) {
    window.addEventListener("load", () => {
        setTimeout(() => {
            entranceScreen.classList.add("hidden");
        }, 500);
    });
}

const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartClose = document.getElementById("cartClose");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartEmpty = document.getElementById("cartEmpty");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDeliveryFee = document.getElementById("cartDeliveryFee");
const cartSuccessMessage = document.getElementById("cartSuccessMessage");
const deliveryAddressInput = document.getElementById("deliveryAddress");
const zipCodeInput = document.getElementById("zipCode");
const paymentMethodSelect = document.getElementById("paymentMethod");
const cardFieldsSection = document.getElementById("cartCardFields");
const cardNumberInput = document.getElementById("cardNumber");
const cardHolderInput = document.getElementById("cardHolder");
const cardInstallmentsSelect = document.getElementById("cardInstallments");
const cardExpiryInput = document.getElementById("cardExpiry");
const cardCvvInput = document.getElementById("cardCvv");
const shippingZoneSelect = document.getElementById("shippingZone");
const checkoutButton = document.getElementById("cartCheckout");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navEl = document.querySelector('nav');
const addCartButtons = document.querySelectorAll(".add-cart");

let cart = [];
let currentDeliveryFee = Number(shippingZoneSelect?.value || 14);

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';

    if (!cart.length) {
        cartEmpty.style.display = 'block';
        if (cartSuccessMessage) {
            cartSuccessMessage.hidden = true;
            cartSuccessMessage.classList.remove('show');
        }
        cartSubtotal.textContent = 'R$ 0,00';
        cartDeliveryFee.textContent = formatCurrency(currentDeliveryFee);
        cartTotal.textContent = 'R$ 0,00';
        cartCount.textContent = '0';
        return;
    }

    cartEmpty.style.display = 'none';
    if (cartSuccessMessage) {
        cartSuccessMessage.hidden = true;
        cartSuccessMessage.classList.remove('show');
    }

    let total = 0;
    let totalQuantity = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-body">
                <div>
                    <h4>${item.name}</h4>
                    <p>${formatCurrency(item.price)} x ${item.quantity}<br><small>Tamanho: ${item.size || 'M'}</small></p>
                    ${item.tag ? `<small class="product-tag-inline">${item.tag}</small>` : ''}
                </div>
                <div class="cart-item-meta">
                    <div class="cart-item-qty">
                        <button class="qty-decrease" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-increase" data-index="${index}">+</button>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">Remover</button>
                </div>
            </div>
        `;

        cartItemsContainer.appendChild(itemElement);
    });

    cartSubtotal.textContent = formatCurrency(total);
    cartDeliveryFee.textContent = formatCurrency(currentDeliveryFee);
    cartTotal.textContent = formatCurrency(total + currentDeliveryFee);
    cartCount.textContent = String(totalQuantity);

    document.querySelectorAll('.qty-increase').forEach(button => {
        button.addEventListener('click', () => {
            const index = Number(button.dataset.index);
            cart[index].quantity += 1;
            updateCartDisplay();
        });
    });

    document.querySelectorAll('.qty-decrease').forEach(button => {
        button.addEventListener('click', () => {
            const index = Number(button.dataset.index);
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            } else {
                cart.splice(index, 1);
            }
            updateCartDisplay();
        });
    });

    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', () => {
            const index = Number(button.dataset.index);
            cart.splice(index, 1);
            updateCartDisplay();
        });
    });
}

function toggleCart(open) {
    if (open) {
        cartPanel.classList.add('open');
        cartPanel.setAttribute('aria-hidden', 'false');
    } else {
        cartPanel.classList.remove('open');
        cartPanel.setAttribute('aria-hidden', 'true');
    }
}

function updatePaymentFields() {
    if (!paymentMethodSelect) return;
    if (paymentMethodSelect.value === 'cartao') {
        cardFieldsSection?.removeAttribute('hidden');
        cardNumberInput?.focus();
        document.getElementById('cardAdditional')?.setAttribute('hidden', 'true');
    } else {
        cardFieldsSection?.setAttribute('hidden', 'true');
    }
}

if (mobileMenuBtn && navEl) {
    mobileMenuBtn.addEventListener('click', () => {
        navEl.classList.toggle('open');
        mobileMenuBtn.classList.toggle('active');
    });

    // close nav when a link is clicked (mobile)
    navEl.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navEl.classList.remove('open');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

function formatCep(value) {
    return value.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
}

function formatCard(value) {
    return value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
}

function formatExpiry(value) {
    return value.replace(/\D/g, '').replace(/^(\d{2})(\d)/, '$1/$2').slice(0, 5);
}

function isValidCardDetails() {
    const number = cardNumberInput?.value.replace(/\s/g, '') || '';
    const expiry = cardExpiryInput?.value || '';
    const cvv = cardCvvInput?.value || '';
    return number.length === 16 && /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) && cvv.length === 3;
}

const productModal = document.getElementById('productModal');
const productModalBackdrop = document.getElementById('productModalBackdrop');
const productModalClose = document.getElementById('productModalClose');
const productModalImage = document.getElementById('productModalImage');
const productModalName = document.getElementById('productModalName');
const productModalTag = document.getElementById('productModalTag');
const productModalDescription = document.getElementById('productModalDescription');
const productModalPrice = document.getElementById('productModalPrice');
const productModalAdd = document.getElementById('productModalAdd');
const productModalSize = document.getElementById('productModalSize');
let currentProduct = null;

function openProductModal(product) {
    currentProduct = product;
    productModalName.textContent = product.name;
    productModalTag.textContent = product.tag || 'Produto';
    productModalDescription.textContent = product.description || 'Descrição detalhada do produto para ver todos os detalhes.';
    productModalPrice.textContent = formatCurrency(product.price);
    productModalImage.src = product.image;
    productModalImage.alt = product.name;
    // set default size if present
    currentProduct.size = product.size || 'M';
    if (productModalSize) productModalSize.value = currentProduct.size;
    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
    currentProduct = null;
}

if (productModalClose) {
    productModalClose.addEventListener('click', closeProductModal);
}

if (productModalBackdrop) {
    productModalBackdrop.addEventListener('click', closeProductModal);
}

if (productModalAdd) {
    productModalAdd.addEventListener('click', () => {
        if (!currentProduct) return;
        // consider size as part of uniqueness
        const existingItem = cart.find(item => item.name === currentProduct.name && item.size === currentProduct.size);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...currentProduct, quantity: 1 });
        }
        updateCartDisplay();
        closeProductModal();
        toggleCart(true);
    });
}

if (productModalSize) {
    productModalSize.addEventListener('change', () => {
        if (currentProduct) currentProduct.size = productModalSize.value;
    });
}

function updateDeliveryFee() {
    currentDeliveryFee = Number(shippingZoneSelect?.value || 14);
    updateCartDisplay();
}

if (paymentMethodSelect) {
    paymentMethodSelect.addEventListener('change', () => {
        updatePaymentFields();
        updateDeliveryFee();
    });
}

if (shippingZoneSelect) {
    shippingZoneSelect.addEventListener('change', updateDeliveryFee);
}

if (cardNumberInput) {
    cardNumberInput.addEventListener('input', event => {
        event.target.value = formatCard(event.target.value);
        // when length reaches 19 (including spaces), reveal additional fields
        if ((event.target.value.replace(/\s/g, '')).length >= 16) {
            document.getElementById('cardAdditional')?.removeAttribute('hidden');
            cardHolderInput?.focus();
        }
    });
}

if (cardExpiryInput) {
    cardExpiryInput.addEventListener('input', event => {
        event.target.value = formatExpiry(event.target.value);
    });
}

if (zipCodeInput) {
    zipCodeInput.addEventListener('input', event => {
        event.target.value = formatCep(event.target.value);
    });
}

if (productModal) {
    document.querySelectorAll('.product-card .btn-secondary').forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();
            const card = button.closest('.product-card');
            const addButton = card.querySelector('.add-cart');
            const product = {
                name: addButton.dataset.name,
                price: Number(addButton.dataset.price),
                image: addButton.dataset.image,
                description: card.querySelector('p')?.textContent.trim(),
                tag: card.querySelector('.product-tag')?.textContent.trim(),
            };
            openProductModal(product);
        });
    });
}

if (cartToggle) {
    cartToggle.addEventListener('click', () => toggleCart(true));
}

if (cartClose) {
    cartClose.addEventListener('click', () => toggleCart(false));
}

if (cartBackdrop) {
    cartBackdrop.addEventListener('click', () => toggleCart(false));
}

addCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        const image = button.dataset.image;

        // try to get tag and default size (unissex)
        const card = button.closest('.product-card');
        const tag = card?.querySelector('.product-tag')?.textContent?.trim() || '';
        const defaultSize = 'M';
        const existingItem = cart.find(item => item.name === name && item.size === defaultSize);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, image, quantity: 1, size: defaultSize, tag });
        }

        updateCartDisplay();
        toggleCart(true);
    });
});

if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
        if (!cart.length) return;
        const address = deliveryAddressInput?.value.trim();
        const zipCode = zipCodeInput?.value.trim();
        const paymentMethod = paymentMethodSelect?.value;

        if (!address) {
            alert('Por favor, informe o endereço de entrega.');
            deliveryAddressInput?.focus();
            return;
        }

        if (!zipCode || zipCode.length !== 9) {
            alert('Por favor, informe um CEP válido.');
            zipCodeInput?.focus();
            return;
        }

        if (!paymentMethod) {
            alert('Por favor, selecione uma forma de pagamento.');
            paymentMethodSelect?.focus();
            return;
        }

        if (paymentMethod === 'cartao' && !isValidCardDetails()) {
            alert('Por favor, informe os dados do cartão corretamente.');
            cardNumberInput?.focus();
            return;
        }

        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const totalAmount = subtotal + currentDeliveryFee;
        const paymentName = paymentMethod === 'pix' ? 'PIX' : paymentMethod === 'boleto' ? 'Boleto' : 'Cartão de crédito';

        if (cartSuccessMessage) {
            cartSuccessMessage.innerHTML = `Compra finalizada com sucesso!<br>
                <strong>Subtotal:</strong> ${formatCurrency(subtotal)}<br>
                <strong>Frete:</strong> ${formatCurrency(currentDeliveryFee)}<br>
                <strong>Total:</strong> ${formatCurrency(totalAmount)}<br>
                <strong>Entrega:</strong> ${address} (${zipCode})<br>
                <strong>Pagamento:</strong> ${paymentName}`;
            cartSuccessMessage.hidden = false;
            cartSuccessMessage.classList.add('show');
        } else {
            alert('Compra finalizada! Total: ' + formatCurrency(totalAmount));
        }

        // limpar carrinho e campos do formulário
        cart = [];
        updateCartDisplay();
        deliveryAddressInput.value = '';
        zipCodeInput.value = '';
        paymentMethodSelect.value = 'pix';
        shippingZoneSelect.value = String(currentDeliveryFee || 14);
        updatePaymentFields();
        updateDeliveryFee();

        // fechar carrinho e rolar para a seção de produtos
        setTimeout(() => {
            if (cartPanel) toggleCart(false);
            const collections = document.getElementById('collections');
            if (collections) {
                collections.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.location.hash = '#collections';
            }
        }, 1400);
    });
}

updateCartDisplay();
