document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const keyboardGrid = document.querySelector('.keyboard-grid');

    const keys = [
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
        'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
        'U', 'V', 'W', 'X', 'Y', 'Z', 'Xóa'
    ];

    // Tạo các nút bàn phím
    keys.forEach(keyText => {
        const keyElement = document.createElement('div');
        keyElement.classList.add('key');
        keyElement.textContent = keyText;

        if (keyText === 'Xóa') {
            keyElement.classList.add('delete');
        }

        keyElement.addEventListener('click', () => {
            if (keyText === 'Xóa') {
                // Xóa ký tự cuối cùng
                textInput.value = textInput.value.slice(0, -1);
            } else {
                // Thêm ký tự vào textarea
                textInput.value += keyText;
            }
            // Tập trung lại vào textarea để người dùng tiếp tục gõ
            textInput.focus();
        });

        keyboardGrid.appendChild(keyElement);
    });

    // Tự động focus vào textarea khi trang tải
    textInput.focus();
});