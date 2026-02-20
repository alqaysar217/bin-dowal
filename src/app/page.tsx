"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { User, ShieldCheck, UserCog, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  const [showSplash, setShowSplash] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setShowSplash(false), 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ease-in-out",
        fadeOut ? "opacity-0" : "opacity-100"
      )}>
        <div className="relative">
          <div className="absolute -inset-12 bg-primary/5 rounded-full animate-ping duration-[2000ms]" />
          <div className="relative bg-white p-6 sm:p-8 rounded-[2.5rem] sm:rounded-[3rem] shadow-[0_20px_50px_rgba(15,31,179,0.15)] border border-slate-50">
            <Image 
              src="/logo.png" 
              alt="شعار البنك" 
              width={120} 
              height={120} 
              className="rounded-[2rem] sm:w-[140px] sm:h-[140px]"
              priority
            />
          </div>
        </div>
        
        <div className="mt-12 sm:mt-16 text-center space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-5xl font-black text-primary font-headline tracking-tighter">طلبات</h1>
            <p className="text-slate-400 text-[10px] sm:text-sm font-medium tracking-widest uppercase px-4">نظام طلبات الطعام الذكي</p>
          </div>
          <div className="flex items-center justify-center gap-3 bg-slate-50 px-5 py-2 rounded-full w-fit mx-auto border border-slate-100 shadow-sm">
            <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin text-primary" />
            <p className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">جاري التحقق...</p>
          </div>
        </div>

        <div className="absolute bottom-10 text-center">
          <p className="text-[9px] text-slate-300 font-bold tracking-[0.3em] uppercase">نظام التدوير الذكي</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col items-center justify-center p-4 sm:p-6 space-y-8 sm:space-y-12 animate-in fade-in duration-700">
      {/* الشعار والترحيب */}
      <div className="text-center space-y-4 sm:space-y-6">
        <div className="mx-auto bg-white p-2.5 rounded-[2rem] sm:rounded-[2.5rem] w-fit premium-shadow border border-white">
          <Image 
            src="/logo.png" 
            alt="الشعار" 
            width={70} 
            height={70} 
            className="rounded-[1.5rem] sm:w-[90px] sm:h-[90px]"
          />
        </div>
        <div className="space-y-2 px-2">
          <h1 className="text-4xl sm:text-5xl font-black text-primary tracking-tight font-headline">طلبات</h1>
          <p className="text-slate-500 text-sm sm:text-base font-medium max-w-[280px] sm:max-w-none mx-auto">
            نظام تدوير وتوصيل الطعام الذكي لموظفي البنك
          </p>
        </div>
      </div>

      {/* شبكة اختيار الدور */}
      <div className="grid grid-cols-1 gap-4 w-full max-w-[380px] px-2">
        {[
          { href: "/order", title: "دخول كموظف", desc: "لطلب وجبتك اليومية", icon: User, color: "primary" },
          { href: "/login", title: "دخول كمسؤول قسم", desc: "إدارة طلبات القسم والموظفين", icon: UserCog, color: "secondary" },
          { href: "/login", title: "دخول كمدير للنظام", desc: "التحكم الكامل في النظام", icon: ShieldCheck, color: "primary" }
        ].map((item, idx) => (
          <Link key={idx} href={item.href} className="group">
            <Card className="border-none premium-shadow hover:shadow-xl transition-all duration-300 group-active:scale-95 bg-white rounded-[24px] sm:rounded-[28px] overflow-hidden">
              <CardContent className="p-4 sm:p-6 flex items-center gap-4 sm:gap-6">
                <div className={cn(
                  "p-4 rounded-[18px] sm:rounded-[22px] transition-colors duration-500",
                  "bg-[#F4F6FA] group-hover:text-white",
                  item.color === "primary" ? "group-hover:bg-primary" : "group-hover:bg-secondary"
                )}>
                  <item.icon className={cn("h-7 w-7 sm:h-9 sm:w-9", item.color === "primary" ? "text-primary" : "text-secondary", "group-hover:text-white")} strokeWidth={1.5} />
                </div>
                <div className="text-right flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 leading-tight">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="flex flex-col items-center gap-1 pt-4">
        <p className="text-[9px] text-slate-400 font-bold tracking-[0.2em] uppercase opacity-70">طُور بواسطة</p>
        <Link href="https://instagram.com/mahmoud_codes" target="_blank" className="text-[11px] font-black text-primary hover:scale-110 transition-transform">
          @mahmoud_codes
        </Link>
      </div>
    </div>
  );
}