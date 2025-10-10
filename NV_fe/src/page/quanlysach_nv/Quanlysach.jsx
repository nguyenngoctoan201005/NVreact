import './Quanlysach.css'

export function Quanlysach() {
    return (
        <main>
            <div className="nv_trangqls_tieude">Quản lý sách </div>
            <hr style={{border: '1px solid rgb(210, 206, 206)' , width: '1200px' , marginLeft: '25px' ,marginTop: '25px'}} />


                <div className="nv_trangqls_noidung">
                    <div className="nv_trangqls_noidung_tieude">Thông tin sách</div>

                    <table width="1150px" height="50px">
                        <tr className="nv_trangqls_noidung_thongtinsach">
                            <th style={{width: '70px' }}>Mã sách</th>
                            <th style={{width: '280px' }}>Tên sách</th>
                            <th>Tác giả</th>
                            <th>Thể loại</th>
                            <th>Giá bán</th>
                            <th style={{width: '50px '}}>Tồn kho</th>
                            <th>Thao tác</th>

                        </tr>

                        <tr>
                            <td>S001</td>
                            <td>Nhà giả kim</td>
                            <td>Paulo Coelho</td>
                            <td>Văn học</td>
                            <td>120,000 VND</td>
                            <td>50</td>
                            <td><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td>
                        </tr>

                        <tr>
                            <td>S001</td>
                            <td>Nhà giả kim</td>
                            <td>Paulo Coelho</td>
                            <td>Văn học</td>
                            <td>120,000 VND</td>
                            <td>50</td>
                            <td><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td>
                        </tr>

                        <tr>
                            <td>S001</td>
                            <td>Nhà giả kim</td>
                            <td>Paulo Coelho</td>
                            <td>Văn học</td>
                            <td>120,000 VND</td>
                            <td>50</td>
                            <td><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td>
                        </tr>

                        <tr>
                            <td>S001</td>
                            <td>Nhà giả kim</td>
                            <td>Paulo Coelho</td>
                            <td>Văn học</td>
                            <td>120,000 VND</td>
                            <td>50</td>
                            <td><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td>
                        </tr>

                        <tr>
                            <td>S001</td>
                            <td>Nhà giả kim</td>
                            <td>Paulo Coelho</td>
                            <td>Văn học</td>
                            <td>120,000 VND</td>
                            <td>50</td>
                            <td><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td>
                        </tr>

                        <tr>
                            <td>S001</td>
                            <td>Nhà giả kim</td>
                            <td>Paulo Coelho</td>
                            <td>Văn học</td>
                            <td>120,000 VND</td>
                            <td>50</td>
                            <td><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td>
                        </tr>
                    </table>
                </div>

        </main>
    )

}