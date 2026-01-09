import Image from "next/image";
import { PersonDoneIcons, PersonIcons, RightIcons} from "../icons";

export default function NewNotification() {
  return (
    <div className="rounded-xl px-[30px] pt-[41px] pb-[33px] bg-[linear-gradient(318.34deg,rgba(255,255,255,0.9)_-11.19%,#F07134_65.99%,#F48148_96.81%),linear-gradient(0deg,rgba(21,31,41,0.1),rgba(21,31,41,0.1))]  ">
        <div className="flex  mb-3 items-center gap-4 ">
            <Image
            width={65}
            height={65}
            alt="img"
            src={'/logo.svg'}
            />
            <h3 className="mr-auto text-white font-medium text-[28px]">Новое уведомление</h3>
            <RightIcons/>
        </div>  
        {
            [1,2].map((_, index) => {
                return (
                  <div key={index} className="bg-white mb-4 rounded-3xl py-[19px] pl-[12px] pr-[20px]">
            <div className="flex items-center justify-between">
                <div className="flex items-center bg-[#F5F5F59D] px-4 py-1 rounded-2xl border-border border gap-[2px]">
                  <PersonIcons/>  <p className="font-medium mb-[1px] text-[11px]">Ai поиск заказ</p>
                </div>
                  <p className="text-[10px] opacity-50">Создана 2 дня назад</p>
            </div>
            <div className="flex items-center my-1 justify-between">
             <p className="text-[18px] font-semibold text-black">Уборка квартиры, завтра, 10:00</p>

            <Image src={'/circleStatus.png'} width={47} height={47} alt="img"/>
            </div>

            <div className="inline-flex items-center bg-[#F5F5F59D] px-4 py-1 rounded-2xl border-border border gap-[2px]">
                  <PersonDoneIcons/>  <p className="font-medium mb-[1px] text-[11px]">Принять заказ</p>
                </div>
                  </div>   
                )
            })
        }
    </div>
  )
}
