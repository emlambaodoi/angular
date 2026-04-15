import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  standalone: false
})
export class Cart implements OnInit {
  cartItems: any[] = [];
  selectedItems: boolean[] = []; // Mảng đánh dấu các item được tích chọn
  selectAll: boolean = false; // Trạng thái của nút "Chọn tất cả"

  ngOnInit() {
    this.loadCart();
  }

  // 1. Tải dữ liệu từ LocalStorage
  loadCart() {
    const saved = localStorage.getItem('myCart_Lab3');
    this.cartItems = saved ? JSON.parse(saved) : [];
    // Mặc định tạo mảng false (chưa chọn) cho tất cả sản phẩm
    this.selectedItems = new Array(this.cartItems.length).fill(false);
  }

  // 2. Lưu lại vào LocalStorage khi có thay đổi
  saveCart() {
    localStorage.setItem('myCart_Lab3', JSON.stringify(this.cartItems));
  }

  // 3. Tăng giảm số lượng
  increaseQty(index: number) {
    this.cartItems[index].quantity++;
    this.saveCart();
  }

  decreaseQty(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;
      this.saveCart();
    }
  }

  // 4. Xóa sản phẩm
  removeItem(index: number) {
    if (confirm('Bạn có chắc muốn bỏ sản phẩm này khỏi giỏ hàng?')) {
      this.cartItems.splice(index, 1);
      this.selectedItems.splice(index, 1);
      this.saveCart();
      this.checkSelectAll(); // Cập nhật lại nút Chọn tất cả
    }
  }

  // 5. Logic Checkbox
  toggleSelectAll() {
    for (let i = 0; i < this.selectedItems.length; i++) {
      this.selectedItems[i] = this.selectAll;
    }
  }

  checkSelectAll() {
    // Nếu tất cả đều true thì nút SelectAll tự bật, ngược lại thì tắt
    this.selectAll = this.cartItems.length > 0 && this.selectedItems.every(val => val);
  }

// THÊM HÀM NÀY VÀO TRONG CLASS Cart:
  extractPrice(priceStr: any): number {
    if (!priceStr) return 0;
    // Bỏ hết các ký tự không phải số (đ, dấu chấm)
    let str = String(priceStr).replace(/\D/g, '');
    let price = parseInt(str);
    return isNaN(price) ? 0 : price;
  }

  // SỬA LẠI HÀM TÍNH TỔNG TIỀN NÀY:
  get totalPrice(): number {
    let total = 0;
    for (let i = 0; i < this.cartItems.length; i++) {
      if (this.selectedItems[i]) {
        // Dùng hàm extractPrice vừa viết ở trên
        total += this.extractPrice(this.cartItems[i].product.price) * this.cartItems[i].quantity;
      }
    }
    return total;
  }

  get totalSelected(): number {
    return this.selectedItems.filter(v => v).length;
  }

  // Hàm hỗ trợ format tiền tệ để hiển thị
  formatCurrency(value: number): string {
    return value.toLocaleString('vi-VN') + 'đ';
  }

  // Hàm hỗ trợ dịch màu sắc
  getColorName(index: number): string {
    const colors = ['Xanh nước biển', 'Màu da', 'Màu trắng', 'Màu đen', 'Màu xám'];
    return colors[index] || 'Mặc định';
  }

  // Hàm hỗ trợ lấy ảnh thu nhỏ
  getThumbImage(item: any): string {
    const colorKeys = ['blue', 'skin', 'white', 'black', 'grey'];
    const key = colorKeys[item.colorIndex];
    if (item.product?.imageSlider && item.product.imageSlider[key]) {
      return item.product.imageSlider[key][0];
    }
    return 'https://placehold.co/100'; // Ảnh phụ
  }
}