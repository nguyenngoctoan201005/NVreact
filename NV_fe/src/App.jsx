import './App.css'

import { NV_Bangdieukhien } from './page/nv_page/nv_bangdieukhien/NV_Bangdieukhien.jsx'
import { NV_Quanlydonhang } from './page/nv_page/nv_quanlydonhang/NV_Quanlydonhang.jsx'
import { NV_Huyvatrahang} from './page/nv_page/nv_huyvatrahang/NV_Huyvatrahang.jsx'
import { NV_Baotrisach } from './page/nv_page/nv_baotrisach/NV_Baotrisach.jsx'
import { NV_Quanlydanhgia } from './page/nv_page/nv_quanlydanhgia/NV_Quanlydanhgia.jsx'
import { NV_Chitietdonhang } from './page/nv_page/nv_chitietdonhang/NV_Chitietdonhang.jsx'
import { NV_Thongke } from './page/nv_page/nv_thongke/NV_Thongke.jsx'
import { NV_Chinhsuasach } from './page/nv_page/nv_chinhsuasach/NV_Chinhsuasach.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import { QTV_Bangdieukhien } from './page/qtv_page/qtv_bangdieukhien/QTV_Bangdieukhien.jsx'
import { QTV_Quanlysach } from './page/qtv_page/qtv_quanlysach/QTV_Quanlysach.jsx'
import { QTV_Themsachmoi } from './page/qtv_page/qtv_themsachmoi/QTV_Themsachmoi.jsx'
import { QTV_Quanlytheloai } from './page/qtv_page/qtv_quanlytheloai/QTV_Quanlytheloai.jsx'



function App() {

  return (
    // <div className="app-container">
      <Routes>
        <Route path="/bangdieukhien" element={<NV_Bangdieukhien />}></Route>
        <Route path="/quanlydonhang" element={<NV_Quanlydonhang />}></Route>
        <Route path="/huyvatrahang" element={<NV_Huyvatrahang />}></Route>
        <Route path="/baotrisach" element={<NV_Baotrisach />}></Route>
        <Route path="/quanlydanhgia" element={<NV_Quanlydanhgia />}></Route>
        <Route path="/thongke" element={<NV_Thongke />}></Route>
        <Route path="/chinhsuasach" element={<NV_Chinhsuasach />}></Route>
        <Route path="/chitietdonhang" element={<NV_Chitietdonhang />}></Route>
        <Route path="/qtvbangdieukhien" element={<QTV_Bangdieukhien />}></Route>
        <Route path="/qtvquanlysach" element={<QTV_Quanlysach />}></Route>
        <Route path="/qtvthemsachmoi" element={<QTV_Themsachmoi />}></Route>
        <Route path="/qtvquanlytheloai" element={<QTV_Quanlytheloai />}></Route>
      </Routes>
    // </div>
  )
}

export default App