import React from 'react'
import "./App.css"
import banner from './img/banner.svg'
import ava1 from './img/ava1.svg'
import ava2 from './img/ava2.svg'
import ava3 from './img/ava3.svg'
import logo from "./img/logo.svg"
import facebook from './img/facebook.svg'
import instagram from './img/instagram.svg'
import youtube from './img/youtube.svg'

export default function App() {
  return (
    <div>
        <section className='banner'>
            <img src={banner} alt="" className='banner-img'/>
            <div className="content">
                <h2 className='title'>Наша команда</h2>
                <p className='description'>Значимость этих проблем настолько очевидна, что базовый вектор развития позволяет оценить значение экспериментов, поражающих по своей масштабности и грандиозности. Мы вынуждены отталкиваться от того, что консультация с широким активом.</p>
                <div className='emp'>
                    <img src={ava1} alt="" className='ava'/>
                    <img src={ava2} alt="" className='ava'/>
                    <img src={ava3} alt="" className='ava'/>
                </div>
            </div>
        </section>
        <footer className='footer'>
            <div className="col-4 menu">
                <img src={logo} alt="" className='logo'/>
                <p className='num'>+7 (999) 543-54-54</p>
                <p className='g'>Мастерская</p>
            </div>
            <div className="col-4 nav-menu">
                <div className='menu'>
                    <p className='b'>Репродукции</p>
                    <p className='g'>Франция</p>
                    <p className="g">Германия</p>
                    <p className="g">Англия</p>
                </div>
                <div className='menu'>
                    <p className='b'>Новинки</p>
                    <p className="g">2021</p>
                    <p className="g">2020</p>
                </div>
                <div className='menu'>
                    <p className="b">О нас</p>
                    <p className="g">Художники</p>
                    <p className="g">Менеджеры</p>
                </div>
            </div>
            <div className="col-4 contact">
                <div className='nav'>
                    <img src={facebook} alt="" />
                    <img src={instagram} alt="" />
                    <img src={youtube} alt="" />

                </div>
                <p className="g">Ink. House ®</p>
                <p className="g">All rights reserved</p>
            </div>

        </footer>
    </div>
  )
}
