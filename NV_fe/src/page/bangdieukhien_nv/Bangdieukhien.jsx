import './Bangdieukhien.css'

export function Bangdieukhien() {
    return (
            <main>
                <div className="nv_trangbdk_tieude">Bảng điều khiển</div>
                <hr />
                    <div className="nv_trangbdk_noidung">
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Đơn hàng mới</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Đang giao</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Huỷ/Yêu cầu trả hàng</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Tổng doanh thu hôm nay</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                    </div>
                    <div className="nv_trangbdk_noidung">
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Đánh giá mới</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Cảnh báo hết hàng</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu" style={{ color: 'red' }}>19</div>
                        </div>
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Số lượng sách</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                        <div className="nv_trangbdk_noidung_caco">
                            <div className="nv_trangbdk_noidung_caco_tieude">Tổng doanh thu</div>
                            <div className="nv_trangbdk_noidung_caco_dulieu">19</div>
                        </div>
                    </div>
            </main>
    )
}