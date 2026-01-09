"use client"
import Image from "next/image";

export default function AiCard({className = "",image, fullname,text}:{className?:string;image:string;fullname:string,text:string}) {
  return (
    <div className={`w-full text-center bg-primary  text-white rounded-4xl   ${className}`}>
      <div className="p-[30px] pb-0">
        <h3 className='text-[24px] text-nowrap font-bold mb-2.5'>{fullname}</h3>
        <p className='text-[16px]'>{text}</p>
      </div>
    
       <Image
          src={image}
          alt="Hero Image"
          width={295}
          height={192}
          className="w-full object-contain mt-4"
        />
    </div>
  )
}
