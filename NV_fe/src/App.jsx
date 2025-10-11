import './App.css'
import { Nav } from './nav/Nav.jsx'
import { Bangdieukhien } from './page/bangdieukhien_nv/Bangdieukhien.jsx'
import { Quanlydonhang } from './page/quanlydonhang_nv/Quanlydonhang.jsx'
import { Huyvatrahang } from './page/huyvatrahang_nv/Huyvatrahang.jsx'
import { Quanlysach } from './page/quanlysach_nv/Quanlysach.jsx'
import { Quanlydanhgia } from './page/quanlydanhgia_nv/Quanlydanhgia.jsx'
import { Chitietdonhang } from './page/chitietdonhang/Chitietdonhang.jsx'
import { Thongke } from './page/thongke_nv/Thongke.jsx'
import { Chinhsuasach } from './page/chinhsuasach/Chinhsuasach.jsx'
import { Routes, Route } from 'react-router'
function App() {

  return (
    <div className="app-container">
      <Nav />
      <Routes>
        <Route path="/" element={<Bangdieukhien />}></Route>
        <Route path="/quanlydonhang" element={<Quanlydonhang />}></Route>
        <Route path="/huyvatrahang" element={<Huyvatrahang />}></Route>
        <Route path="/quanlysach" element={<Quanlysach />}></Route>
        <Route path="/quanlydanhgia" element={<Quanlydanhgia />}></Route>
        <Route path="/thongke" element={<Thongke />}></Route>
        <Route path="/quanlysach/chinhsuasach" element={<Chinhsuasach />}></Route>
      </Routes>
    </div>
  )
}

export default App
