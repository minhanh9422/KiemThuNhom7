const pages = {
    'dashboard': `
        <div class="dashboard-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 24px;">
            <div class="stat-card" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <div style="color: #4b5563; font-size: 13px; margin-bottom: 12px; font-weight: 500;">Tổng doanh thu</div>
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <span style="font-size: 26px; font-weight: 700; color: #111827;">125.500.000.000đ</span>
                    <span style="color: #10b981; font-size: 13px; font-weight: 600;">+11.02% <i class="fas fa-arrow-trend-up"></i></span>
                </div>
            </div>
            
            <div class="stat-card" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <div style="color: #4b5563; font-size: 13px; margin-bottom: 12px; font-weight: 500;">Chi phí vận hành</div>
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <span style="font-size: 26px; font-weight: 700; color: #111827;">45.200.000.000đ</span>
                    <span style="color: #374151; font-size: 13px; font-weight: 600;">-0.03% <i class="fas fa-arrow-trend-down"></i></span>
                </div>
            </div>
            
            <div class="stat-card" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <div style="color: #4b5563; font-size: 13px; margin-bottom: 12px; font-weight: 500;">Đơn hàng mới</div>
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <span style="font-size: 26px; font-weight: 700; color: #111827;">2.450.351</span>
                    <span style="color: #10b981; font-size: 13px; font-weight: 600;">+15.03% <i class="fas fa-arrow-trend-up"></i></span>
                </div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1.9fr 1.1fr; gap: 20px; margin-bottom: 24px;">
            <div class="content-box" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                    <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #111827;">Doanh thu</h3>
                    <span style="font-size: 14px; color: #9ca3af; font-weight: 500; cursor: pointer;">Đơn hàng</span>
                    <div style="margin-left: auto; display: flex; gap: 15px; font-size: 13px; font-weight: 500;">
                        <span style="color: #ef4444;"><i class="fas fa-circle" style="font-size: 8px;"></i> Năm nay</span>
                        <span style="color: #3b82f6;"><i class="fas fa-circle" style="font-size: 8px;"></i> Năm ngoài</span>
                    </div>
                </div>
                <div class="chart-container-1" style="width: 100%; height: 280px; position: relative;">
                    <img src="./src/images/bieudo.png" alt="Biểu đồ doanh thu" style="width:100%; height:100%; object-fit:contain;">
                </div>
            </div>

            <div class="content-box" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <h3 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 700; color: #111827;">Nguồn khách hàng</h3>
                <div class="chart-container-2" style="width: 100%; height: 280px; position: relative;">
                    <img src="./src/images/khachhang.png" alt="Nguồn khách hàng" style="width:100%; height:100%; object-fit:contain;">
                </div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="content-box" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <h3 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 700; color: #111827;">Thiết bị truy cập</h3>
                <div class="chart-container-3" style="width: 100%; height: 240px; position: relative;">
                    <img src="./src/images/thongke.png" alt="Thiết bị truy cập" style="width:100%; height:100%; object-fit:contain;">
                </div>
            </div>

            <div class="content-box" style="background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb;">
                <h3 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 700; color: #111827;">Biểu đồ vị trí</h3>
                <div class="chart-container-4" style="width: 100%; height: 240px; position: relative;">
                    <img src="./src/images/tron.png" alt="Biểu đồ vị trí" style="width:100%; height:100%; object-fit:contain;">
                </div>
            </div>
        </div>
    `,
    'danh-sach-ton-kho': `
        <div class="content-box">
            <h3 class="box-title">Tìm kiếm</h3>
            <form class="validate-form">
                <div class="form-grid col-2">
                    <div class="form-group">
                        <label>Nhà cung cấp (1)</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng điền thông tin nhà cung cấp</span>
                    </div>
                    <div class="form-group">
                        <label>Mã đơn hàng liên quan (1)</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Mã đơn hàng liên quan không được để trống</span>
                    </div>
                    <div class="form-group">
                        <label>Nhà cung cấp (2)</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng điền thông tin nhà cung cấp</span>
                    </div>
                    <div class="form-group">
                        <label>Mã đơn hàng liên quan (2)</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Mã đơn hàng liên quan không được để trống</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm</button>
                    <button type="button" class="btn-outline">Thêm sản phẩm</button>
                </div>
            </form>
            <h3 class="box-title">Danh mục</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr><th>Mã sản phẩm</th><th>Hình ảnh</th><th>Tên sản phẩm</th><th>Danh mục</th><th>Tồn kho</th><th>Đơn vị</th></tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="6" style="text-align: center; color: #9ca3af; padding: 30px;">Chưa có dữ liệu tồn kho</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'tao-phieu-nhap': `
        <div class="content-box">
            <form class="validate-form">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <h3 style="margin:0;">Tạo phiếu nhập kho</h3>
                    <div style="display:flex; gap:10px;">
                        <button type="button" class="btn-search"><i class="fas fa-download"></i> Nhập kho</button>
                        <button type="button" class="btn-outline"><i class="fas fa-upload"></i> Xuất kho</button>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="form-group"><label>Mã số phiếu</label><input type="text" placeholder="Value"><span class="error-message">Vui lòng điền mã số phiếu</span></div>
                    <div class="form-group">
                        <label>Ngày lập phiếu</label>
                        <input type="date">
                        <span class="error-message">Vui lòng chọn ngày lập phiếu</span>
                    </div>
                    <div class="form-group"><label>Người tạo phiếu</label><input type="text" value="Bằng Cổ Tay" disabled></div>
                    <div class="form-group">
                        <label>Nhà cung cấp</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập tên nhà cung cấp</span>
                    </div>
                    <div class="form-group">
                        <label>Mã đơn hàng liên quan</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng điền mã đơn hàng liên quan</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm</button>
                    <button type="button" class="btn-outline">Thêm sản phẩm</button>
                </div>
            </form>
            <h3 class="box-title">Chi tiết sản phẩm</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr><th>STT</th><th>Hình ảnh</th><th>Sản phẩm</th><th>Mã SKU</th><th>Số lượng</th><th>ĐVT</th><th>Đơn giá</th><th>Thành tiền</th><th>Hành động</th></tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="9" style="text-align: center; color: #9ca3af; padding: 30px;">Vui lòng thêm sản phẩm vào phiếu nhập</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'quan-ly-hoa-don': `
        <div class="content-box">
            <h3 class="box-title">Tìm kiếm</h3>
            <form class="validate-form">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Mã hóa đơn</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng điền mã hóa đơn</span>
                    </div>
                    <div class="form-group">
                        <label>Ngày lập hóa đơn</label>
                        <input type="date">
                        <span class="error-message">Vui lòng chọn ngày lập hóa đơn</span>
                    </div>
                    <div class="form-group">
                        <label>Trạng thái</label>
                        <select>
                            <option value="">Chọn trạng thái</option>
                            <option value="1">Đã thanh toán</option>
                            <option value="2">Chưa thanh toán</option>
                        </select>
                        <span class="error-message">Vui lòng chọn trạng thái</span>
                    </div>
                    <div class="form-group">
                        <label>Khách Hàng</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập tên khách hàng</span>
                    </div>
                    <div class="form-group">
                        <label>Mã đơn hàng</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng điền mã đơn hàng</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm</button>
                    <button type="button" class="btn-outline">Thêm sản phẩm</button>
                </div>
            </form>
            <h3 class="box-title">Chi tiết hóa đơn</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr><th><input type="checkbox"></th><th>Mã hóa đơn</th><th>Mã đơn hàng</th><th>Khách hàng</th><th>Ngày lập</th><th>Tổng tiền</th><th>Trạng thái VAT</th><th>Hành động</th></tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="8" style="text-align: center; color: #9ca3af; padding: 30px;">Không tìm thấy hóa đơn nào</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'quan-ly-san-pham': `
        <div class="content-box">
            <h3 class="box-title">Tìm kiếm</h3>
            <form class="validate-form">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Tên sản phẩm</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập tên sản phẩm</span>
                    </div>
                    <div class="form-group">
                        <label>Mã SKM</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập mã SKM</span>
                    </div>
                    <div class="form-group">
                        <label>Danh mục</label>
                        <select>
                            <option value="">Chọn danh mục</option>
                            <option value="1">Bàn</option>
                            <option value="2">Ghế</option>
                        </select>
                        <span class="error-message">Vui lòng chọn danh mục sản phẩm</span>
                    </div>
                    <div class="form-group">
                        <label>Chất liệu</label>
                        <select>
                            <option value="">Chọn chất liệu</option>
                            <option value="1">Gỗ</option>
                            <option value="2">Kim loại</option>
                        </select>
                        <span class="error-message">Vui lòng chọn chất liệu</span>
                    </div>
                    <div class="form-group">
                        <label>Tình trạng kho</label>
                        <select>
                            <option value="">Chọn tình trạng</option>
                            <option value="1">Còn hàng</option>
                            <option value="2">Hết hàng</option>
                        </select>
                        <span class="error-message">Vui lòng chọn tình trạng kho</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm</button>
                    <button type="button" class="btn-outline">Thêm sản phẩm</button>
                </div>
            </form>
            <h3 class="box-title">Chi tiết sản phẩm</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr><th>STT</th><th>Hình ảnh</th><th>Tên sản phẩm</th><th>Mã sản phẩm</th><th>Phân loại</th><th>Giá cốt</th><th>Tồn kho</th><th>Trạng thái</th><th>Hành động</th></tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="9" style="text-align: center; color: #9ca3af; padding: 30px;">Không có dữ liệu sản phẩm</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
    'chinh-sach': `
        <div class="content-box">
            <h3 class="box-title">Tìm kiếm chính sách</h3>
            <form class="validate-form">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Tên chính sách</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập tên chính sách</span>
                    </div>
                    <div class="form-group">
                        <label>Mã chính sách</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập mã chính sách</span>
                    </div>
                    <div class="form-group">
                        <label>Trạng thái</label>
                        <select>
                            <option value="">Chọn trạng thái</option>
                            <option value="đang áp dụng">Đang áp dụng</option>
                            <option value="hết hiệu lực">Hết hiệu lực</option>
                        </select>
                        <span class="error-message">Vui lòng chọn trạng thái chính sách</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm</button>
                    <button type="button" class="btn-outline">Thêm chính sách</button>
                </div>
            </form>

            <h3 class="box-title">Chi tiết chính sách</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Mã chính sách</th>
                            <th>Tên chính sách</th>
                            <th>Loại chính sách</th>
                            <th>Thời hạn</th>
                            <th>Phạm vi áp dụng</th>
                            <th>Trạng thái</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="8" style="text-align: center; color: #9ca3af; padding: 30px;">Chưa có dữ liệu chính sách</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div style="display: flex; justify-content: flex-end; margin-top: 20px;">
                <button type="button" class="btn-outline">Làm mới</button>
            </div>
        </div>
    `,
    'banner-blog': `
        <div class="content-box">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">
                <h3 style="margin: 0; font-size: 18px; font-weight: bold;">Tìm kiếm nội dung quảng cáo</h3>
                <div style="display: flex; gap: 10px;">
                    <button type="button" class="btn-search" style="background: #2c6975;"><i class="fas fa-image"></i> Banner</button>
                    <button type="button" class="btn-outline"><i class="fas fa-blog"></i> Blog</button>
                </div>
            </div>
            <form class="validate-form">
                <div class="form-grid col-2">
                    <div class="form-group">
                        <label>Tên chiến dịch / Bài viết</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập tên chiến dịch hoặc bài viết</span>
                    </div>
                    <div class="form-group">
                        <label>Mã Banner / Blog</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Vui lòng nhập mã định danh tương ứng</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm</button>
                    <button type="button" class="btn-outline">Thêm mới nội dung</button>
                </div>
            </form>

            <h3 class="box-title">Danh sách bài đăng & Quảng cáo</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Hình ảnh</th>
                            <th>Tên chiến dịch / Tiêu đề</th>
                            <th>Vị trí hiển thị</th>
                            <th>Thời gian chạy</th>
                            <th>Lượt tương tác</th>
                            <th>Trạng thái</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="8" style="text-align: center; color: #9ca3af; padding: 30px;">Chưa có dữ liệu bài viết hay chiến dịch quảng cáo nào</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div style="display: flex; justify-content: flex-end; margin-top: 20px;">
                <button type="button" class="btn-outline">Làm mới</button>
            </div>
        </div>
    `,
    'quan-ly-cskh': `
        <div class="content-box">
            <h3 class="box-title">Bộ lọc quản lý khách hàng & Phản hồi</h3>
            <form class="validate-form">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Tên khách hàng</label>
                        <input type="text" placeholder="Nhập tên...">
                        <span class="error-message">Vui lòng nhập danh xưng khách hàng</span>
                    </div>
                    <div class="form-group">
                        <label>Số điện thoại / Email</label>
                        <input type="text" placeholder="Value">
                        <span class="error-message">Thông tin liên hệ bắt buộc phải nhập</span>
                    </div>
                    <div class="form-group">
                        <label>Mức độ ưu tiên</label>
                        <select>
                            <option value="">Chọn mức độ</option>
                            <option value="low">Thấp</option>
                            <option value="medium">Trung bình</option>
                            <option value="high">Khẩn cấp</option>
                        </select>
                        <span class="error-message">Vui lòng phân loại độ ưu tiên</span>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 30px;">
                    <button type="submit" class="btn-search">Tìm kiếm nhanh</button>
                    <button type="button" class="btn-outline">Tạo Ticket hỗ trợ</button>
                </div>
            </form>

            <h3 class="box-title">Danh sách yêu cầu hỗ trợ (CSKH)</h3>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Mã Ticket</th>
                            <th>Khách hàng</th>
                            <th>Nội dung phản ánh</th>
                            <th>Ngày tiếp nhận</th>
                            <th>Nhân viên xử lý</th>
                            <th>Độ khẩn</th>
                            <th>Trạng thái</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="8" style="text-align: center; color: #9ca3af; padding: 30px;">Hộp thư hỗ trợ hiện đang trống</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div style="display: flex; justify-content: flex-end; margin-top: 20px;">
                <button type="button" class="btn-outline">Tải lại danh sách</button>
            </div>
        </div>
    `
};

// Hàm điều hướng chính thay đổi ruột content
function navigateTo(pageId) {
    const mainContent = document.getElementById('main-content');
    if (pages[pageId]) {
        mainContent.innerHTML = pages[pageId];
    } else {
        mainContent.innerHTML = `<div class="content-box"><h3>Tính năng đang được cập nhật</h3><p>Trang [${pageId}] hiện chưa có dữ liệu mẫu.</p></div>`;
    }
}

// Lắng nghe sự kiện click trên thanh Menu Sidebar
document.querySelectorAll('.menu-item, .sub-menu-item').forEach(item => {
    item.addEventListener('click', function(e) {
        const target = this.getAttribute('data-target');
        
        // Nếu là menu cha có chứa sub-menu con
        const parentGroup = this.parentElement;
        if (parentGroup.classList.contains('menu-group')) {
            e.preventDefault();
            parentGroup.classList.toggle('open');
            return;
        }

        // Đổi màu nền Active cho menu được chọn
        document.querySelectorAll('.menu-item, .sub-menu-item').forEach(el => el.classList.remove('active'));
        this.classList.add('active');

        if (target) {
            e.preventDefault();
            navigateTo(target);
        }
    });
});

// Mặc định ban đầu khi tải trang sẽ hiển thị màn hình Dashboard trước
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('dashboard');
});
// Hàm kiểm tra và bật/tắt trạng thái lỗi
function validateForm(formElement) {
    let isValid = true;
    
    // Tìm tất cả các ô input và select có nằm trong form
    const inputs = formElement.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        // Bỏ qua các ô bị disabled không cần nhập
        if (input.disabled) return;

        const formGroup = input.parentElement; // Lấy thẻ .form-group bao quanh ô nhập

        // Kiểm tra điều kiện: Nếu ô nhập trống (bạn có thể viết thêm điều kiện check độ dài, kí tự ở đây)
        if (input.value.trim() === '') {
            formGroup.classList.add('invalid'); // Hiện viền đỏ + chữ đỏ
            isValid = false;
        } else {
            formGroup.classList.remove('invalid'); // Xóa viền đỏ nếu đã nhập đúng
        }
    });

    return isValid;
}

// Lắng nghe sự kiện submit form (áp dụng cho toàn bộ các form khi chuyển trang)
document.addEventListener('submit', function (e) {
    // Kiểm tra xem có phải form tìm kiếm trong dashboard/admin không
    if (e.target && e.target.tagName === 'FORM') {
        e.preventDefault(); // Ngăn trang web bị load lại khi bấm nút
        
        const isFormValid = validateForm(e.target);
        
        if (isFormValid) {
            alert('Form hợp lệ! Đang tiến hành tìm kiếm dữ liệu...');
            // Thực hiện tiếp code xử lý tìm kiếm của bạn ở đây
        }
    }
});

// Thêm sự kiện xóa lỗi "nửa chừng" khi người dùng bắt đầu gõ lại chữ
document.addEventListener('input', function (e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) {
        const formGroup = e.target.parentElement;
        if (formGroup.classList.contains('invalid') && e.target.value.trim() !== '') {
            formGroup.classList.remove('invalid');
        }// ================= XỬ LÝ SỰ KIỆN FORM ĐĂNG NHẬP =================
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Chặn hành vi load lại trang mặc định của form
    
    let isLoginValid = true;
    const usernameInput = document.getElementById('login-username');
    const passwordInput = document.getElementById('login-password');

    // 1. Kiểm tra trống tài khoản
    if (usernameInput.value.trim() === '') {
        usernameInput.closest('.form-group').classList.add('invalid');
        isLoginValid = false;
    } else {
        usernameInput.closest('.form-group').classList.remove('invalid');
    }

    // 2. Kiểm tra trống mật khẩu
    if (passwordInput.value.trim() === '') {
        passwordInput.closest('.form-group').classList.add('invalid');
        isLoginValid = false;
    } else {
        passwordInput.closest('.form-group').classList.remove('invalid');
    }

    // 3. Nếu nhập đầy đủ -> Thực hiện chuyển màn hình sang Dashboard
    if (isLoginValid) {
        // Ẩn hoàn toàn màn hình Đăng nhập đi
        document.getElementById('login-screen').style.display = 'none';
        
        // Hiện bộ khung quản trị Admin (Header, Sidebar) lên
        document.getElementById('admin-main-layout').style.display = 'block';
        
        // Gọi hàm render dữ liệu Dashboard lên vùng nội dung chính
        navigateTo('dashboard');
    }
});

// Xóa viền đỏ cảnh báo khi admin gõ chữ vào lại
document.querySelectorAll('#login-form input').forEach(input => {
    input.addEventListener('input', function() {
        const formGroup = this.closest('.form-group');
        if (formGroup.classList.contains('invalid') && this.value.trim() !== '') {
            formGroup.classList.remove('invalid');
        }
    });
});

// Logic ẩn/hiện mật khẩu (nút con mắt)
document.getElementById('toggle-password').addEventListener('click', function() {
    const passwordInput = document.getElementById('login-password');
    const icon = this.querySelector('i');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.className = 'far fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        icon.className = 'far fa-eye';
    }
});

// CẬP NHẬT LẠI HÀM SỰ KIỆN BAN ĐẦU: 
// Khi vừa mở trang web lên, không chạy ngay hàm navigateTo('dashboard') nữa, 
// để tránh việc dữ liệu admin bị lọt ra ngoài khi chưa đăng nhập.
document.addEventListener('DOMContentLoaded', () => {
    // Để trống khu vực này, giao diện Login trong file HTML sẽ hiển thị mặc định
});
    }
});