'use client'

import Image from 'next/image'

interface Props {
  title: string
  price: string
  originalPrice: string
  installments: string
  coupon: string
  url: string
  image: string
  discount: number
}

export default function WhatsAppPreview({ title, price, originalPrice, installments, coupon, url, image, discount }: Props) {
  const now = new Date()
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

  return (
    <div className="relative mx-auto w-full max-w-[340px] h-[600px] bg-white border-[8px] border-on-surface rounded-[40px] overflow-hidden shadow-2xl flex flex-col">
      {/* Status Bar */}
      <div className="bg-[#075e54] h-6 w-full flex justify-between px-6 items-center flex-shrink-0">
        <span className="text-white text-[10px]">{time}</span>
        <div className="flex gap-1 items-center">
          <span className="material-symbols-outlined text-white text-[12px]">network_cell</span>
          <span className="material-symbols-outlined text-white text-[12px]">battery_full</span>
        </div>
      </div>

      {/* Chat Header */}
      <div className="bg-[#075e54] px-3 py-2 flex items-center gap-2 flex-shrink-0">
        <span className="material-symbols-outlined text-white text-base">arrow_back</span>
        <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden flex-shrink-0">
          <span className="material-symbols-outlined text-secondary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-xs truncate">Promoções do Dia 🛒🙌💳</p>
          <p className="text-white/80 text-[10px]">online agora</p>
        </div>
        <span className="material-symbols-outlined text-white text-base">more_vert</span>
      </div>

      {/* Chat Body */}
      <div className="whatsapp-bg flex-1 p-3 overflow-y-auto relative">
        {/* Date badge */}
        <div className="flex justify-center mb-3">
          <span className="bg-[#d1e4f4] text-on-surface-variant text-[10px] px-3 py-1 rounded-md shadow-sm uppercase font-bold">
            Hoje
          </span>
        </div>

        {/* Message bubble */}
        <div className="whatsapp-bubble p-1 max-w-[95%] relative">
          {image && (
            <div className="rounded-lg overflow-hidden mb-2 bg-gray-100">
              <img
                src={image}
                alt={title}
                className="w-full object-cover max-h-48"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
          )}

          <div className="px-2 pb-2 space-y-1">
            <p className="text-on-surface text-xs leading-relaxed">
              {title && (
                <>
                  👉 <b>{title}</b>
                  <br /><br />
                </>
              )}
              {originalPrice && (
                <>
                  ❌ De <s>R$ {originalPrice}</s><br />
                </>
              )}
              {price && (
                <>
                  💸 Por <b>R$ {price}</b><br /><br />
                </>
              )}
              {installments && (
                <>
                  💳 {installments} 🤩<br /><br />
                </>
              )}
              {coupon && (
                <>
                  🎟️ Use o Cupom: <b>{coupon.toUpperCase()}</b><br /><br />
                </>
              )}
              {url && (
                <>
                  🔗 <u className="text-blue-600 break-all">{url}</u>
                </>
              )}
            </p>

            <div className="flex justify-end items-center gap-1 mt-1">
              <span className="text-[10px] text-on-surface-variant">{time}</span>
              <span className="material-symbols-outlined text-[#4fc3f7] text-[14px]">done_all</span>
            </div>
          </div>

          {/* Discount seal */}
          {discount > 0 && (
            <div className="offer-seal absolute -top-3 -right-3 bg-action-green text-white w-14 h-14 rounded-full flex flex-col items-center justify-center border-2 border-white shadow-lg">
              <span className="font-bold text-[13px] leading-tight">{discount}%</span>
              <span className="text-[8px] uppercase font-bold">OFF</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Input Bar */}
      <div className="w-full p-2 bg-[#efeae2] flex items-center gap-2 flex-shrink-0">
        <div className="flex-1 bg-white rounded-full flex items-center px-3 py-1 gap-1 shadow-sm">
          <span className="material-symbols-outlined text-outline text-base">sentiment_satisfied</span>
          <span className="text-outline text-xs flex-1 truncate">Mensagem</span>
          <span className="material-symbols-outlined text-outline text-base">attach_file</span>
        </div>
        <div className="w-9 h-9 rounded-full bg-[#075e54] flex items-center justify-center text-white shadow-md flex-shrink-0">
          <span className="material-symbols-outlined text-base">mic</span>
        </div>
      </div>
    </div>
  )
}
