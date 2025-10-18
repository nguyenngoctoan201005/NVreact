import './App.css'
import { Nav } from './nav/NV_Nav.jsx'
import { Bangdieukhien } from './page/nv_page/nv_bangdieukhien/Bangdieukhien.jsx'
import { Quanlydonhang } from './page/nv_page/nv_quanlydonhang/Quanlydonhang.jsx'
import { Huyvatrahang } from './page/nv_page/nv_huyvatrahang/Huyvatrahang.jsx'
import { Quanlysach } from './page/nv_page/nv_quanlysach/Quanlysach.jsx'
import { Quanlydanhgia } from './page/nv_page/nv_quanlydanhgia/Quanlydanhgia.jsx'
import { Chitietdonhang } from './page/nv_page/nv_chitietdonhang/Chitietdonhang.jsx'
import { Thongke } from './page/nv_page/nv_thongke/Thongke.jsx'
import { Chinhsuasach } from './page/nv_page/nv_chinhsuasach/Chinhsuasach.jsx'
import { Routes, Route } from 'react-router'
function App() {

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Bangdieukhien />}></Route>
        <Route path="/quanlydonhang" element={<Quanlydonhang />}></Route>
        <Route path="/huyvatrahang" element={<Huyvatrahang />}></Route>
        <Route path="/quanlysach" element={<Quanlysach />}></Route>
        <Route path="/quanlydanhgia" element={<Quanlydanhgia />}></Route>
        <Route path="/thongke" element={<Thongke />}></Route>
        <Route path="/chinhsuasach" element={<Chinhsuasach />}></Route>
        <Route path="/chitietdonhang" element={<Chitietdonhang />}></Route>
      </Routes>
    </div>
  )
}

export default App
