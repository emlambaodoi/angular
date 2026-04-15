import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router'; // Dùng để đọc ID trên URL
import { ApiService, Post } from '../services/api'; // Dùng để gọi API

@Component({
  selector: 'app-user-posts',
  templateUrl: './user-posts.html',
  standalone: false 
})
export class UserPosts implements OnInit {
  
  userId: string = '';
  posts: Post[] = []; // Mảng chứa danh sách bài viết
  isLoading: boolean = false; // Biến tạo hiệu ứng xoay xoay khi đang tải chờ mạng

  // Bơm 2 công cụ cần thiết vào
  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    // 1. Lấy ID từ URL (VD: 7984625)
    this.userId = this.route.snapshot.paramMap.get('id') || '';

    // 2. Nếu có ID thì tiến hành gọi API
    if (this.userId) {
      this.fetchPosts();
    }
  }

fetchPosts() {
    this.isLoading = true; 
    console.log('Bắt đầu gọi API cho User:', this.userId); // In ra để theo dõi

    this.apiService.getUserPosts(this.userId).subscribe({
      next: (data) => {
        console.log('Thành công! Lấy được dữ liệu:', data);
        this.posts = data; 
      },
      error: (err) => {
        console.error('LỖI RỒI BẠN ƠI:', err); // Báo lỗi đỏ ra Console
        alert(`Không thể tải bài viết! Lỗi: ${err.status} - ${err.statusText}`);
      }
    }).add(() => {
      // Hàm .add() này giống như block "finally"
      // Dù API thành công hay thất bại thì cuối cùng CŨNG PHẢI TẮT LOADING
      this.isLoading = false; 
    });
  }
}