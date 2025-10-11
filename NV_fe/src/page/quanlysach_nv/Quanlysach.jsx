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
                            <th style={{width: '70px' }} className='qls_th'>Mã sách</th>
                            <th style={{width: '280px' }} className='qls_th'>Tên sách</th>
                            <th className='qls_th'>Tác giả</th>
                            <th className='qls_th'>Thể loại</th>
                            <th className='qls_th'>Giá bán</th>
                            <th style={{width: '50px '}} className='qls_th'>Tồn kho</th>
                            <th className='qls_th'>Thao tác</th>

                        </tr>

                        <tr>
                            <td className='qls_td'>S001</td>
                            <td className='qls_td'>Nhà giả kim</td>
                            <td className='qls_td'>Paulo Coelho</td>
                            <td className='qls_td'>Văn học</td>
                            <td className='qls_td'>120,000 VND</td>
                            <td className='qls_td'>50</td>
                            <Link to ={'/chinhsuasach'}><td className='qls_td'><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td></Link>
                        </tr>

                        <tr>
                            <td className='qls_td'>S001</td>
                            <td className='qls_td'>Nhà giả kim</td>
                            <td className='qls_td'>Paulo Coelho</td>
                            <td className='qls_td'>Văn học</td>
                            <td className='qls_td'>120,000 VND</td>
                            <td className='qls_td'>50</td>
                            <Link to ={'/chinhsuasach'}><td className='qls_td'><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td></Link>
                        </tr>

                        <tr>
                            <td className='qls_td'>S001</td>
                            <td className='qls_td'>Nhà giả kim</td>
                            <td className='qls_td'>Paulo Coelho</td>
                            <td className='qls_td'>Văn học</td>
                            <td className='qls_td'>120,000 VND</td>
                            <td className='qls_td'>50</td>
                            <Link to ={'/chinhsuasach'}><td className='qls_td'><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td></Link>
                        </tr>

                        <tr>
                            <td className='qls_td'>S001</td>
                            <td className='qls_td'>Nhà giả kim</td>
                            <td className='qls_td'>Paulo Coelho</td>
                            <td className='qls_td'>Văn học</td>
                            <td className='qls_td'>120,000 VND</td>
                            <td className='qls_td'>50</td>
                           <Link to ={'/chinhsuasach'}><td className='qls_td'><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td></Link>
                        </tr>

                        <tr>
                            <td className='qls_td'>S001</td>
                            <td className='qls_td'>Nhà giả kim</td>
                            <td className='qls_td'>Paulo Coelho</td>
                            <td className='qls_td'>Văn học</td>
                            <td className='qls_td'>120,000 VND</td>
                            <td className='qls_td'>50</td>
                            <Link to ={'/chinhsuasach'}><td className='qls_td'><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td></Link>
                        </tr>

                        <tr>
                            <td className='qls_td'>S001</td>
                            <td className='qls_td'>Nhà giả kim</td>
                            <td className='qls_td'>Paulo Coelho</td>
                            <td className='qls_td'>Văn học</td>
                            <td className='qls_td'>120,000 VND</td>
                            <td className='qls_td'>50</td>
                            <Link to ={'/chinhsuasach'}><td className='qls_td'><button className="nv_trangqls_noidung_button">Chỉnh sửa</button></td></Link> 
                        </tr>
                    </table>
                </div>

        </main>
    )

}