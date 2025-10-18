import './Quanlydanhgia.css'
import { Nav } from '../../../nav/NV_Nav'
export function Quanlydanhgia() {
    return (
        <>
            <Nav />
            <main>
                <div className="nv_trangdgbl_tieude">Quản lý đánh giá/bình luận</div>
                <hr style={{ border: '1px solid rgb(210, 206, 206)', width: '1150px', marginLeft: '25px', marginTop: '25px' }} />

                <div className="nv_trangdgbl_noidung">
                    <div className="nv_trangdgbl_noidung_tieude">Đánh giá bình luận từ khác hàng</div>
                    <table width="1150px">
                        <tr>
                            <th style={{ borderRadius: '10px 0 0 10px' }}>Tên khách hàng</th>
                            <th>Tên sách</th>
                            <th>Đánh giá</th>
                            <th>Bình luận</th>
                            <th>Ngày đánh giá</th>
                            <th style={{ borderRadius: '0px 10px 10px 0px' }}>Thao tác</th>
                        </tr>

                        <tr>
                            <td>Nguyễn Văn A</td>
                            <td>Đắc Nhân Tâm</td>
                            <td>5 sao</td>
                            <td>Sách rất hay và bổ ích!</td>
                            <td>2023-10-01</td>
                            <td><button className="nv_trangdgbl_noidung_btnxoa">Xoá</button> <button className="nv_trangdgbl_noidung_btnan">Ẩn</button></td>
                        </tr>

                        <tr>
                            <td>Nguyễn Văn A</td>
                            <td>Đắc Nhân Tâm</td>
                            <td>5 sao</td>
                            <td>Sách rất hay và bổ ích!</td>
                            <td>2023-10-01</td>
                            <td><button className="nv_trangdgbl_noidung_btnxoa">Xoá</button> <button className="nv_trangdgbl_noidung_btnan">Ẩn</button></td>
                        </tr>

                        <tr>
                            <td>Nguyễn Văn A</td>
                            <td>Đắc Nhân Tâm</td>
                            <td>5 sao</td>
                            <td>Sách rất hay và bổ ích!</td>
                            <td>2023-10-01</td>
                            <td><button className="nv_trangdgbl_noidung_btnxoa">Xoá</button> <button className="nv_trangdgbl_noidung_btnhien">Hiện</button></td>
                        </tr>

                        <tr>
                            <td>Nguyễn Văn A</td>
                            <td>Đắc Nhân Tâm</td>
                            <td>5 sao</td>
                            <td>Sách rất hay và bổ ích!</td>
                            <td>2023-10-01</td>
                            <td><button className="nv_trangdgbl_noidung_btnxoa">Xoá</button> <button className="nv_trangdgbl_noidung_btnan">Ẩn</button></td>
                        </tr>

                        <tr>
                            <td>Nguyễn Văn A</td>
                            <td>Đắc Nhân Tâm</td>
                            <td>5 sao</td>
                            <td>Sách rất hay và bổ ích!</td>
                            <td>2023-10-01</td>
                            <td><button className="nv_trangdgbl_noidung_btnxoa">Xoá</button> <button className="nv_trangdgbl_noidung_btnan">Ẩn</button></td>
                        </tr>
                    </table>
                </div>




                <div className="nv_trangdgbl_chitietdanhgia">
                    <div className="nv_trangdgbl_chitietdanhgia_tieude">Chi tiết đánh giá</div>
                    <hr style={{ border: '1px solid gainsboro' }} />
                    <div className="nv_trangdgbl_chitietdanhgia_noidung">
                        <div className="nv_trangdgbl_chitietdanhgia_tensach">Tên sách : Đắc nhân tâm </div>
                        <div className="nv_trangdgbl_chitietdanhgia_nhan">Mã đơn sách : S001</div>
                        <div className="nv_trangdgbl_chitietdanhgia_nhan">Ngày đánh giá : 19/10/2025</div>
                        <div className="nv_trangdgbl_chitietdanhgia_nhan">Khách hàng : Nguyễn Văn A </div>
                        <div className="nv_trangdgbl_chitietdanhgia_nhan">Mã khách hàng : KH01</div>
                        <div className="nv_trangdgbl_chitietdanhgia_nhan">Đánh giá : 5 sao</div>

                        <hr style={{ border: '1px solid gainsboro' }} />
                        <div className="nv_trangdgbl_chitietdanhgia_nhan">Bình luận :</div>
                        <div className="nv_trangdgbl_chitietdanhgia_binhluan">Sách rất hay và bổ ích cho tôi ! Sẽ mua tiếp tặng bạn bè</div>
                        <hr style={{ border: '1px solid gainsboro' }} />
                        <div>Thao tác : <button className="nv_trangdgbl_noidung_btnxoa">Xoá</button> <button className="nv_trangdgbl_noidung_btnan">Ẩn</button></div>
                    </div>
                </div>
            </main>
        </>

    )
}