import { Mail, Phone } from "lucide-react";
import Container from "../ui-costom/container";

export default function Footer() {
  return (
    <footer className='w-full pt-[60px] pb-[41px] bg-[#F8F8F8]'>
      <Container>
        <div  className="flex flex-wrap gap-20 sm:gap-[156px] pb-10 border-b border-broder">
          <div >
            <h3 className="text-primary text-[40px] -mt-3 mb-10  font-semibold">coozin</h3>
            <div className="flex items-center mb-4 gap-[6px]">
              <Mail size={24} className="text-primary"/>
                <p className="text-foreground text-[16px]">info@name-com.uz</p>
            </div>
            <div className="flex items-center gap-[6px]">
              <Phone size={24} className="text-primary"/>
                <p className="text-foreground font-semibold text-[16px]">+998 71 000 00 00</p>
            </div>
          </div>

          <div>
              <h3 className="text-[18px] font-bold mb-[24px]">Навигация</h3>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
          </div>
          <div>
              <h3 className="text-[18px] font-bold mb-[24px]">Навигация</h3>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
          </div>
          <div>
              <h3 className="text-[18px] font-bold mb-[24px]">Навигация</h3>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
              <p className="font-medium text-[16px] mb-[16px]">название</p>
          </div>
        </div>

        <div className="flex items-center gap-[50px] pt-10 justify-end">
        <p className="text-[14px] font-medium">Пользовательское соглашение</p>
        <p className="text-[14px] font-medium">Политика конфиденциальности</p>
        </div>
      </Container>
    </footer>
  )
}
