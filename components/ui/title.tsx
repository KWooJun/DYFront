import { ChevronRight, MessageCircleQuestion, Star } from "lucide-react";

interface TitleProps {
  title: string;
  subTitle: string;
  children?: React.ReactNode;
}

export default function Title({ title, subTitle, children }: TitleProps) {
  return (
    <span className="flex gap-1 text-sm items-center">
      <button className="text-brand-secondary hover:text-orange-200 hover:cursor-pointer ">
        <Star size={16} fill={"currentColor"} />
      </button>
      <span>{title}</span>
      <ChevronRight size={12} />
      <span className="font-bold">{subTitle}</span>
      {children && (
        <span className="relative group">
          <MessageCircleQuestion size={20} color={"#364153"} />
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
            {children}
          </div>
        </span>
      )}
    </span>
  );
}
