import "./App.css"
import cars from "./assets/cars.png";
import logo from "./assets/logo.png";
import img1 from "./assets/merc.png";
import img2 from "./assets/merc1.png";
import img3 from "./assets/merc2.png";
const App = () => {
  return (
    <div className='container'>
        <div className='w-full h-[60px] flex items-center justify-between py-[10px] px-[100px] bg-black'>
          <div className='flex gap-[30px]'>
            <div className='w-[30px] h-[30px] bg-red-500 text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-brands fa-facebook-f"></i></div>
            <div className='w-[30px] h-[30px] bg-[#7B1312] text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-brands fa-instagram"></i></div>
            <div className='w-[30px] h-[30px] bg-[#7B1312] text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-brands fa-vk"></i></div>
          </div>
          <div className='flex gap-[50px]'>
            <div className='flex gap-[7px] items-center'>
              <div className='w-[30px] h-[30px] bg-[#272727] text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-solid fa-phone-volume"></i></div> <p className='text-[#7B7B7B] font-normal text-sm museo'>+7 (495) 108 - 52 - 40</p>
            </div>
            <div className='flex gap-[7px] items-center'>
              <div className='w-[30px] h-[30px] bg-[#272727] text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-regular fa-envelope"></i></div> <p className='text-[#7B7B7B] font-normal text-sm museo'>info@cargi.ru <span className='text-red-500'>•</span> manager@cargi.ru</p>
            </div>
            <div className='flex gap-[7px] items-center'>
              <div className='w-[30px] h-[30px] bg-[#272727] text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-solid fa-location-dot"></i></div> <p className='text-[#7B7B7B] font-normal text-sm museo'>Бережковская наб., д. 20 стр. 61</p>
            </div>
            <div className='flex gap-[7px] items-center'>
              <div className='w-[30px] h-[30px] bg-[#272727] text-red-50 rounded-[50%] flex items-center justify-center'><i class="fa-regular fa-clock"></i></div> <p className='text-[#7B7B7B] font-normal text-sm museo'>Пнд - Вск: с 10:00 до 19:00</p>
            </div>
          </div>
        </div>
        <section
  className="h-screen bg-cover bg-center py-[30px] px-[100px]"
  style={{ backgroundImage: `url(${cars})` }}
>
 <header className='flex justify-between items-center'>
    <div><img src={logo} alt="logo" /></div>
    <nav>
      <ul className='flex gap-[20px]'>
        <select name="" id="" className='text-red-50 outline-none font-semibold text-base'>
          <option value="">Типы работ</option>
        </select>
        <span className='text-red-500'>•</span>
        <li><a href="" className='text-red-50 outline-none font-semibold text-base'>Видео</a></li>
        <span className='text-red-500'>•</span>
        <select name="" id="" className='text-red-50 outline-none font-semibold text-base'>
          <option value="">Офис на колесах</option>
        </select>
        <span className='text-red-500'>•</span>
        <select name="" id="" className='text-red-50 outline-none font-semibold text-base'>
          <option value="">Услуги</option>
        </select>
        <span className='text-red-500'>•</span>
        <select name="" id="" className='text-red-50 outline-none font-semibold text-base'>
          <option value="">Контакты</option>
        </select>
        <span className='text-red-500'>•</span>
        <li><a href="" className='text-red-50 outline-none font-semibold text-base'>Заказать звонок</a></li>
      </ul>
    </nav>
 </header>
 <section className='py-[100px] px-[100px]'>
  <div className='w-[625px]'>
    <div className='flex justify-end gap-[10px] items-center'><p className='text-[#BABABD] text-normal text-base'>Тюнинг ателье </p> <div className='w-[146px] h-[45px] bg-[#7B1312] text-red-50 rounded-bl-2xl
  rounded-tr-2xl flex items-center justify-center'>Cargi Studio</div></div>
    <h1 className='w-[700px] text-red-50 font-bold text-8xl mb-[60px]'>Новая жизнь вашего авто</h1>
    <p className='text-[#BABABD] text-normal text-base mb-[50px]'>Основание компании Cargi. Первые четыре работы, выполненные нами в этом году, до сих пор радуют Наших первых клиентов.</p>
    <div className='flex gap-[33px] mb-[40px]'>
      <button className='px-[60px] py-[10px] rounded-[30px] text-red-50 bg-[#F62221]'>Выбрать услугу</button>
      <button className='px-[60px] py-[10px] rounded-[30px] text-red-50 border border-red-600
'>Выбрать марку - модель</button>
    </div>
  </div>
  <div className='flex gap-[15px] justify-end'>
    <img src={img1} alt="" />
    <img src={img2} alt="" />
    <img src={img3} alt="" />
  </div>
 </section>
</section>
    </div>
  )
}
export default App
