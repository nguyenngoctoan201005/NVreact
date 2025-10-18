import './Huyvatrahang.css'
import { Nav } from '../../../nav/NV_Nav'
export function Huyvatrahang() {
    return (
        <>
            <Nav />
            <main>
                <div className="nv_tranghuyvatra_tieude">Hủy/Yêu cầu trả hàng</div>
                <hr style={{ border: '1px solid rgb(210, 206, 206)', width: '1150px', marginLeft: '25px', marginTop: '25px' }} />
                <div>
                    <table width="1150px" height="50px" style={{ marginTop: '50px' }}>
                        <tr>
                            <th>Mã đơn hàng</th>
                            <th>Khách hàng</th>
                            <th>Ngày đặt</th>
                            <th>Trạng thái</th>
                            <th>Tổng tiền</th>
                            <th>Thao tác</th>
                        </tr>
                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">yêu cầu trả hàng</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>

                        <tr>
                            <td className="nv_tranghuyvatra_madh">DH001</td>
                            <td className="nv_tranghuyvatra_tenkh">Nguyễn Văn A</td>
                            <td className="nv_tranghuyvatra_ngaydat">10/10/2024</td>
                            <td><div className="nv_tranghuyvatra_trangthai">đã hủy</div></td>
                            <td className="nv_tranghuyvatra_tongtien">150.000đ</td>
                            <td><button className="nv_tranghuyvatra_button">Xem chi tiết</button></td>
                        </tr>
                    </table>
                </div>
            </main>
        </>

    )
}