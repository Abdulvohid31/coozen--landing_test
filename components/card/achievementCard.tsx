export default function AchievementCard({className = "", title,text}:{className?:string;title:string,text:string}) {
    return (
      <div className={`w-full text-center bg-primary text-white rounded-4xl p-[25px] md:p-[30px] md:py-[48px] ${className}`}>
        <h3 className='text-[24px] md:text-[62px] font-bold mb-2.5'>{title}</h3>
        <p className='text-[16px] md:text-[24px]'>{text}</p>
      </div>
    )
  }
  