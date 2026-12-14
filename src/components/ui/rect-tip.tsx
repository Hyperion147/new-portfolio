import Image from "next/image";

interface RectTipProps {
  heading: string;
  description: string;
  photo: string;
  link: string;
  className?: string;
}

const RectTipComp = ({
  heading,
  description,
  photo,
  link,
  className = ""
}: RectTipProps) => {
  return (
    <div className={`group/tip relative inline-block ${className}`}>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute -top-20 left-1/2 z-40 flex -translate-x-1/2 translate-y-2 gap-2 rounded-md border border-gray-300 p-2 text-xs opacity-0 backdrop-blur-2xl transition-[opacity,transform] duration-200 ease-out group-hover/tip:pointer-events-auto group-hover/tip:translate-y-0 group-hover/tip:opacity-100 dark:text-white w-48 h-16"
      >
        <Image
          width={46}
          height={46}
          src={photo}
          alt={heading}
          className="aspect-square h-full shrink-0 rounded-md object-cover"
        />
        <div className="flex flex-col justify-center overflow-hidden">
          <p className="font-bold truncate">{heading}</p>
          <p className="text-gray-500 dark:text-gray-400 line-clamp-2 leading-tight">
            {description}
          </p>
        </div>
      </a>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-black transition-opacity hover:opacity-70 dark:text-white"
      >
        {heading}
      </a>
    </div>
  );
};

export default RectTipComp;
