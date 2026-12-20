"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import DownloadButton from "@/components/ui/downloadButton";

type FeaturedItem = {
  title?: string;
  description?: string;
  roles?: string[];
  image?: string;
  url?: string;
  layout?: "wide" | "pair";
};

const WorkMedia = ({ value, compact }: { value: FeaturedItem; compact?: boolean }) => {
  const href = value?.url || "/";
  const external = Boolean(value?.url);

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={
        compact
          ? "overflow-hidden relative w-full aspect-16/10 shrink-0 rounded-3xl shadow-lg"
          : "overflow-hidden relative w-full lg:w-[66%] xl:w-[66%] aspect-16/10 lg:aspect-5/3 shrink-0 rounded-3xl shadow-lg"
      }
    >
      <Image
        src={value?.image || ""}
        alt={value?.title || "Project Image"}
        fill
        className="object-contain group-hover:scale-102 transition-all duration-700 ease-out p-4"
      />
    </Link>
  );
};

const WorkCopy = ({ value, compact }: { value: FeaturedItem; compact?: boolean }) => {
  const href = value?.url || "/";
  const external = Boolean(value?.url);

  return (
    <div className={compact ? "flex flex-col justify-start flex-1 pt-5 relative z-10" : "flex flex-col justify-center flex-1 py-6 lg:py-10 lg:pl-4 relative z-10"}>
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        <h4 className={`${compact ? "text-xl" : "text-2xl"} font-semibold leading-tight mb-5 group-hover:text-primary transition-colors`}>
          {value?.title}
        </h4>
      </Link>
      <p className="text-muted-foreground text-base sm:text-base">
        {value?.roles?.join(" • ")}
      </p>
      <br />
      <p className="text-primary text-base sm:text-base break-keep">
        {value?.description}
      </p>
    </div>
  );
};

const FeaturedWork = () => {
  const [featureWork, setFeatureWork] = useState<FeaturedItem[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/featured-work");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFeatureWork(data?.featureWork);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  const wideWork = featureWork?.filter((item) => item.layout !== "pair") ?? [];
  const pairWork = featureWork?.filter((item) => item.layout === "pair") ?? [];

  return (
    <section>
      <div className="container">
        <div className="border-x border-border">
          <div className="flex flex-col max-w-3xl mx-auto py-10 px-4 sm:px-7">
            <div className="flex flex-col xs:flex-row gap-5 items-center justify-between">
              <p className="text-sm tracking-[2px] text-primary uppercase font-medium">
                Featured work
              </p>
              <DownloadButton
                variant={"outline"}
                className="h-auto py-3 px-5"
                fileName="2026_ParkJaeseok_Portfolio.pdf"
                label="Download Portfolio"
              />
            </div>
          </div>
          <div className="border-t border-border">
            {wideWork.map((value, index) => (
              <div key={value.title || index} className="group flex flex-col lg:flex-row gap-4 sm:gap-12 max-w-3xl mx-auto px-4 sm:px-7 py-11">
                <WorkMedia value={value} />
                <WorkCopy value={value} />
              </div>
            ))}
            {pairWork.length > 0 && (
              <>
                <div className="border-b border-border mx-6 sm:mx-10 lg:mx-12" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 max-w-3xl mx-auto px-4 sm:px-7 py-11">
                  {pairWork.map((value, index) => (
                    <div key={value.title || index} className="group flex flex-col">
                      <WorkMedia value={value} compact />
                      <WorkCopy value={value} compact />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
