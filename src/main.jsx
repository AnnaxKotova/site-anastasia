import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, AnimatePresence} from 'framer-motion';
import './styles.css';
import authorPhoto from './assets/photo-anastasiia.png';
import marinaCover from './assets/cover-marina-before.png';
import doctorCover from './assets/cover-pozvonite_doktoru.png';

const books=[{id:1,title:'«Позвоните доктору»',type:'из сборника «Парижские истории»',description:'О зависимости от мнений, норм, отношений и собственных эмоций.',price:'4,99 €',excerpt:'Героиня оказывается внутри пространства собственных ожиданий — и постепенно учится слышать себя.',cover:'ДОКТОР …'},{id:2,title:'«Марина до …»',type:'Роман · книга первая трилогии',description:'О зависимости от мнений, норм, отношений и собственных эмоций.',price:'490 ₽',excerpt:'Героиня оказывается внутри пространства собственных ожиданий — и постепенно учится слышать себя.',cover:'МАРИНА\nДО …'}];
const events=[{date:'18',month:'октября',time:'19:00',title:'Творческий вечер «Марина до …»',place:'Театральное пространство, Париж',text:'Презентация книги с чтением отрывков и беседой с автором.'},{date:'02',month:'ноября',time:'18:30',title:'Творческая встреча',place:'Париж',text:'Разговор о литературе, эмиграции и новых авторских проектах.'}];
const fade={hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.65}}};

function App(){
 const [menu,setMenu]=useState(false), [book,setBook]=useState(null), [form,setForm]=useState(false), [sent,setSent]=useState(false);
 const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
 return <div className="site">
  <header className="header"><a className="logo" onClick={()=>go('top')}>Анастасия<br/><span>Алексеевна</span></a><button className="burger" onClick={()=>setMenu(!menu)} aria-label="Меню">☰</button><nav className={menu?'nav open':'nav'}>{[['about','Обо мне'],['books','Книги'],['events','Мероприятия'],['gallery','Галерея'],['contact','Контакты']].map(([id,t])=><button key={id} onClick={()=>go(id)}>{t}</button>)}</nav><button className="nav-cta" onClick={()=>go('books')}>Книги</button></header>
  <main id="top">
   <section className="hero"><div className="hero-copy"><p className="eyebrow">ЛИТЕРАТУРНОЕ ПРОСТРАНСТВО АВТОРА</p><motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8}}>Анастасия<br/><i>Алексеевна</i></motion.h1><p className="lead">Писатель · поэт · автор сценариев<br/>и театральных проектов</p><blockquote>«Читайте. Слушайте. Приходите в театр.<br/>Оставайтесь в этой истории.»</blockquote>
<div className="about-content">

  <h2>Добро пожаловать в мой творческий мир</h2>

  <p>
    Меня зовут Анастасия Наинфа, и этот сайт — пространство моей поэзии,
    литературы и сценических проектов.
  </p>

  <p>
    Здесь я говорю о человеке и его жизни честно — сложно о простом.
    Моё творчество — это способ показать чувства такими, какими они существуют
    на самом деле: без красивых масок и литературной фальши.
  </p>

  <p>
    Меня вдохновляют человеческие судьбы, внутренние конфликты, одиночество,
    любовь, зависимость, страх, поиск себя и борьба с общественными ожиданиями.
  </p>

  <p>
    Я пишу о том, что часто остаётся невысказанным, затрагиваю темы,
    за которые может быть стыдно, но в то же время затрагивающие
    извечный вопрос: «А судьи кто?»
  </p>

  <p>
    О боли, которую принято скрывать, о слабости, которая может стать силой,
    о людях, потерявших себя и пытающихся научиться жить заново.
  </p>

  <p>
    На сайте представлены мои стихи, книги и литературные проекты.
  </p>

  <h3>Мои проекты</h3>

  <p><strong>Статус: Окончено</strong></p>

 <h4>«Позвоните доктору»</h4>

  <p>
Рассказ из сборника «Парижские истории»</p>
<p>Один день из жизни человека, который почти ничего не просит. Утро в холодной парижской квартире, метро в час пик, коллеги на офисной кухне, бар на Шевалере и кот, который будит без будильника. Всё как у всех, пока одно маленькое решение не меняет ход истории.

Мы не знаем, мужчина это или женщина. Рассказ нигде этого не говорит, и в какой-то момент понимаешь, что это неважно. Боль не имеет пола.

Это тихая, пронзительная история о том, как внешне благополучная жизнь может скрывать пустоту. Она напоминает, что рядом может оказаться тот, кто заметит. В рассказе затронута важная тема суицида, поэтому читать его стоит бережно. А финал заставит вас задержать дыхание.

Для тех, кто любит камерную прозу, Париж без открыточного глянца и истории, после которых хочется позвонить близкому человеку.
  </p>
 
  <h4>«Марина до кокаина»</h4>

  <p>
    Первая часть трилогии о наркотической зависимости, созависимых отношениях,
    саморазрушении и психологической травме. Это история о падении человека
    и попытке сохранить себя среди боли и зависимости.
  </p>

  <p><strong>Статус: В процессе</strong></p>

  <h4>«Где была твоя жена?»</h4>

  <p>
    Книга о женском обесценивании, роли женщины в обществе, эмоциональном
    насилии, материнстве и потере собственной личности внутри отношений.
  </p>

  <h4>«Тебе, моя последняя любовь»</h4>

  <p>
    Дневник одинокой души, пишущей письма своей будущей любви. В этой книге
    я намеренно стираю пол автора, чтобы каждый человек смог узнать
    в тексте себя.
  </p>

  <h4>«Парижские рассказы»</h4>

  <p>
    Будущий литературный проект, посвящённый современному Парижу и людям,
    живущим в этом городе.
  </p>

  <p>
    Это заметки, наблюдения и истории о человеческих судьбах, эмиграции,
    столкновении культур, одиночестве среди большого города и попытке
    сохранить человечность вдали от дома.
  </p>

  <p>
    В этом проекте Париж показан не как открытка для туристов, а как живой
    город со своими контрастами, характерами и внутренними драмами.
  </p>

  <p>
    Отрывки и дисклеймеры моего творчества регулярно публикуются
    в моём Instagram-профиле.
  </p>

  <blockquote className="author-manifesto">
    Этот сайт — для тех, кто когда-либо любил, терял, ошибался, собирал себя
    по атомам, но продолжал идти вперёд, оставаясь даже на коленях.
    Это для несомненно сломленных.
    <br /><br />
    Потому что литература для меня — не способ убежать от жизни,
    а способ прожить её честно.
  </blockquote>

</div>
   <div className="actions"><button className="btn primary" onClick={()=>go('books')}>Книги</button><button className="btn ghost" onClick={()=>go('events')}>Мероприятия</button></div></div><div className="hero-photo"><div className="photo-placeholder"><img src={authorPhoto} alt="Анастасия Алексеевна" /></div></div></section>


<section id="books" className="section books">
  <div className="section-label">02 · КНИГИ</div>

{books.map((item) => (
  <div className="book-layout" key={item.id}>
    <div className="book-cover">
      <img
        src={item.id === 1 ? doctorCover : marinaCover}
        alt={item.title}
      />
    </div>

    <div className="book-info">
      <p className="eyebrow">{item.type}</p>
      <h2>{item.title}</h2>
      <p>{item.description}</p>

      <button
        className="text-link"
        onClick={() => setBook(item)}
      >
        Прочитать отрывок →
      </button>

      <div className="purchase">
        <div>
          <span>Электронная книга</span>
          <b>{item.price}</b>
        </div>

        <button
          className="btn primary"
          onClick={() => setBook(item)}
        >
          Купить
        </button>
      </div>

      <div className="formats">
        <span>EPUB · смартфон / планшет / e-reader</span>
        <span>PDF · ноутбук / компьютер / планшет</span>
        <span>MOBI · электронная книга</span>
      </div>
    </div>
  </div>
))}
</section>

<section id="events" className="section events coming-soon">
  <div className="section-label">03 · АФИША</div>
  <div className="coming-soon-content">
    <p className="eyebrow">СКОРО</p>
    <h2>Coming soon</h2>
    <p>Новые спектакли, презентации, чтения и творческие встречи.</p>
  </div>
</section>
   <section id="gallery" className="section gallery"><div className="section-label">04 · ФОТОГАЛЕРЕЯ</div><h2>За кулисами</h2><div className="masonry">{['Спектакли','Репетиции','Презентации','Автор за работой','Творческие встречи','Концерты'].map((x,i)=><div className={'gallery-item g'+(i+1)} key={x}><span>{x}</span></div>)}</div></section>
   <section className="section project" style={{ display: 'none' }}><div><p className="eyebrow">БУДУЩИЙ АВТОРСКИЙ ПРОЕКТ</p><h2>«Авторская история»</h2><p>Персональная услуга находится в разработке. Можно оставить предварительную заявку — условия появятся позднее.</p></div><button className="btn primary" onClick={()=>setForm(true)}>Оставить заявку</button></section>
   <section id="contact" className="contact"><div><p className="eyebrow">ОСТАВАЙТЕСЬ НА СВЯЗИ</p><h2>Читайте.<br/><i>Слушайте.</i><br/>Приходите в театр.</h2></div><div className="contact-links"><a href="mailto:annanainfa@gmail.com
">annanainfa@gmail.com</a><a href="https://www.instagram.com/annanainfa/">Социальные сети автора</a><a href="https://www.helloasso.com/associations/heritage-t/formulaires/1">Платформа для донатов</a></div></section>
  </main>
  <footer>© {new Date().getFullYear()} Анастасия Алексеевна <span>·</span> Литературное пространство</footer>
  <AnimatePresence>{book&&<Modal onClose={()=>setBook(null)}><p className="eyebrow">ОТРЫВОК</p><h2>{book.title}</h2><p>{book.excerpt}</p><hr/><p>Выберите формат электронной книги:</p><div className="format-buttons"><button onClick={()=>alert('OK')}>EPUB</button><button onClick={()=>alert('OK')}>PDF</button><button onClick={()=>alert('OK')}>MOBI</button></div><button className="btn primary full" onClick={()=>alert('Для оплаты свяжитесь с нами по адресу annanainfa@gmail.com')}>Перейти к оплате · {book.price}</button></Modal>}{form&&<Modal onClose={()=>{setForm(false);setSent(false)}}><p className="eyebrow">КОНТАКТ</p><h2>Связаться с автором</h2>{sent?<p className="success">Спасибо! Заявка подготовлена к отправке.</p>:<form onSubmit={e=>{e.preventDefault();setSent(true)}}><input required placeholder="Имя и фамилия"/><input required type="email" placeholder="E-mail"/><input placeholder="Телефон"/><select defaultValue=""><option value="" disabled>Удобный способ связи</option><option>Email</option><option>Телефон</option><option>Telegram</option></select><textarea required rows="5" placeholder="Описание идеи / истории"></textarea><button className="btn primary full">Отправить заявку</button></form>}</Modal>}</AnimatePresence>
 </div>
}
function Modal({children,onClose}){return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}><motion.div className="modal" initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} exit={{y:30,opacity:0}}><button className="close" onClick={onClose}>×</button>{children}</motion.div></motion.div>}
createRoot(document.getElementById('root')).render(<App/>);
