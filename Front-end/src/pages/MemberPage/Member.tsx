import Header from '../Header'
import Footer from '../Footer'

function Member() {
  return (
    <>
        <Header />
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className='text-5xl font-bold mt-10'>Members</div>
            <div className='grid grid-flow-col grid-rows-2 gap-10 mb-15 mt-5'>
              <a href="#" target='_blank'>
                <div className='mx-15 my-5'>
                <img src="" alt="" className='drop-shadow-xl w-[263px] h-[415px] rounded-3xl'/>
                <p className='text-2xl text-center mt-5'>Pakkapol Boonluck</p>
                <p className='text-xl text-center'></p>
                </div>
              </a>
              <a href="#" target='_blank'>
                <div className='mx-15 my-5'>
                <img src="" alt="" className='drop-shadow-xl w-[263px] h-[415px] rounded-3xl'/>
                <p className='text-2xl text-center mt-5'>Kritchanat Kulwanich</p>
                <p className='text-xl text-center'></p>
                </div>
              </a>
              <a href="#" target='_blank'>
                <div className='mx-15 my-5'>
                <img src="" alt="" className='drop-shadow-xl w-[263px] h-[415px] rounded-3xl'/>
                <p className='text-2xl text-center mt-5'>Warut Whamkaveephart</p>
                <p className='text-xl text-center'></p>
                </div>
              </a>
              <a href="#" target='_blank'>
                <div className='mx-15 my-5'>
                <img src="" alt="" className='drop-shadow-xl w-[263px] h-[415px] rounded-3xl'/>
                <p className='text-2xl text-center mt-5'>Thanakorn Praditkanok</p>
                <p className='text-xl text-center'></p>
                </div>
                </a>
                <a href="#" target='_blank'>
                <div className='mx-15 my-5'>
                <img src="" alt="" className='drop-shadow-xl w-[263px] h-[415px] rounded-3xl'/>
                <p className='text-2xl text-center mt-5'>Chaiwat Kor-u-thaisathian</p>
                <p className='text-xl text-center'></p>
                </div>
                </a>
              <a href="#" target='_blank'>
                <div className='mx-15 my-5'>
                <img src="" alt="" className='drop-shadow-xl w-[263px] h-[415px] rounded-3xl'/>
                <p className='text-2xl text-center mt-5'>Kittiyakarn Kaewmungkun</p>
                <p className='text-xl text-center'></p>
                </div>
              </a>
            </div>
        </div>
        <Footer />
    </>
  )
}

export default Member
