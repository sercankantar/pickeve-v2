"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
};

const scriptedPrompts = [
  {
    id: "welcome",
    question: "Merhabalar. Pickeve'e hoş geldiniz. Size yardımcı olabilmem için adınızı  öğrenebilir miyim?",
    video:
      "https://res.cloudinary.com/dipiizvm5/video/upload/v1763584172/konusuyor-1_jdmhaj.mp4",
  },
  {
    id: "email",
    question: "Teşekkürler! E-posta adresinizi paylaşır mısınız?",
    video:
      "https://res.cloudinary.com/dipiizvm5/video/upload/v1763584171/konusuyor-2_pvxxl8.mp4",
  },
  {
    id: "need",
    question:
      "Hangi hizmetimizle ilgileniyorsunuz? Kısa bir not bırakabilirsiniz.",
    video:
      "https://res.cloudinary.com/dipiizvm5/video/upload/v1763584171/konusuyor-3_gyjld6.mp4",
  },
];

const IDLE_VIDEO = "https://res.cloudinary.com/dipiizvm5/video/upload/v1763584172/duruyor_xuj44l.mp4";
const CLOSING_VIDEO = "https://res.cloudinary.com/dipiizvm5/video/upload/v1763584171/konusuyor-4_s4v0ct.mp4";

export function ChatFlowSection() {
  const [messages, setMessages] = React.useState<Message[]>([
    { id: "welcome", sender: "bot", text: scriptedPrompts[0].question },
  ]);
  const [inputValue, setInputValue] = React.useState("");
  const [step, setStep] = React.useState(0);
  const [currentVideo, setCurrentVideo] = React.useState<string>(scriptedPrompts[0].video);
  const [isPlayingIdle, setIsPlayingIdle] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRefMobile = React.useRef<HTMLVideoElement>(null);
  const videoRefDesktop = React.useRef<HTMLVideoElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const chatContainerRef = React.useRef<HTMLDivElement>(null);
  const currentVideoTypeRef = React.useRef<"speaking" | "idle" | "closing">("speaking");
  const [isVideoVisible, setIsVideoVisible] = React.useState(false);

  const isFlowComplete = step >= scriptedPrompts.length;

  // Video bitince idle video'ya geç
  const handleVideoEnd = () => {
    if (currentVideoTypeRef.current === "speaking" || currentVideoTypeRef.current === "closing") {
      // Konuşma veya kapanış videoları bitince idle'a geç
      setCurrentVideo(IDLE_VIDEO);
      setIsPlayingIdle(true);
      currentVideoTypeRef.current = "idle";
    }
  };

  // Step değiştiğinde uygun videoyu göster
  React.useEffect(() => {
    if (step < scriptedPrompts.length) {
      setCurrentVideo(scriptedPrompts[step].video);
      setIsPlayingIdle(false);
      currentVideoTypeRef.current = "speaking";
    }
  }, [step]);

  // Görünür olmayan video elementini sessize al
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        // Mobilde - desktop video'yu sessize al
        if (videoRefDesktop.current) {
          videoRefDesktop.current.muted = true;
          videoRefDesktop.current.pause();
        }
        if (videoRefMobile.current) {
          videoRefMobile.current.muted = false;
        }
      } else {
        // Desktop'ta - mobil video'yu sessize al
        if (videoRefMobile.current) {
          videoRefMobile.current.muted = true;
          videoRefMobile.current.pause();
        }
        if (videoRefDesktop.current) {
          videoRefDesktop.current.muted = false;
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Section görünür olduğunda videoyu başlat
  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const getVisibleVideo = () => {
      // Mobilde mobil video, desktop'ta desktop video
      if (window.innerWidth < 1024) {
        return videoRefMobile.current;
      } else {
        return videoRefDesktop.current;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVideoVisible(true);
            const video = getVisibleVideo();
            if (video) {
              video.play().catch(() => {
                // Autoplay engellenirse sessiz modda dene
                const videoRetry = getVisibleVideo();
                if (videoRetry) {
                  videoRetry.muted = true;
                  videoRetry.play().catch(() => {});
                }
              });
            }
          } else {
            setIsVideoVisible(false);
            const video = getVisibleVideo();
            if (video) {
              video.pause();
            }
          }
        });
      },
      {
        threshold: 0.3, // Section'un %30'u görünür olduğunda tetikle
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Mesajlar değiştiğinde en alta scroll yap
  React.useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!inputValue.trim() || isFlowComplete) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: inputValue.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    if (step < scriptedPrompts.length - 1) {
      const nextStep = step + 1;
      timeoutRef.current = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: scriptedPrompts[nextStep].id,
            sender: "bot",
            text: scriptedPrompts[nextStep].question,
          },
        ]);
        setStep(nextStep);
      }, 700);
    } else {
      setStep(scriptedPrompts.length);
      timeoutRef.current = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: "thanks",
            sender: "bot",
            text: "Tüm cevaplar için teşekkürler! En kısa sürede sizinle iletişime geçeceğiz. 👋",
          },
        ]);
        // Kapanış videosunu göster
        setCurrentVideo(CLOSING_VIDEO);
        setIsPlayingIdle(false);
        currentVideoTypeRef.current = "closing";
      }, 700);
    }
  };

  return (
    <section ref={sectionRef} className="border-t border-black/10 bg-white py-14 text-black dark:border-white/10 dark:bg-[#1A1A1A] dark:text-white lg:py-20">
      <MaxWidthWrapper>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12">
          {/* Chat simulation */}
          <div className="flex-1">
            <div className="rounded-3xl border border-black/10 bg-gray-50 shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-[#121212] dark:shadow-black/40">
              <div className="flex items-center gap-2 border-b border-black/10 px-6 py-4 dark:border-white/10">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                <div className="ml-auto text-xs uppercase tracking-wide text-black/60 dark:text-white/60">
                  {/* Sağ üst kısım chatin*/}
                </div>
              </div>
              
              {/* Video panel - Mobilde chat içinde, desktop'ta ayrı */}
              <div className="lg:hidden border-b border-black/10 dark:border-white/10 p-3">
                <div className="flex items-center justify-center">
                  <div className="relative h-[200px] w-[200px] overflow-hidden rounded-full border-4 border-black/10 shadow-lg dark:border-white/10">
                    <video
                      ref={videoRefMobile}
                      key={currentVideo}
                      src={currentVideo}
                      className="h-full w-full object-cover"
                      autoPlay={isVideoVisible}
                      muted={false}
                      loop={isPlayingIdle}
                      onEnded={handleVideoEnd}
                      playsInline
                    />
                  </div>
                </div>
              </div>

              <div ref={chatContainerRef} className="flex h-[360px] flex-col gap-3 overflow-y-auto px-6 py-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-3 text-sm sm:text-base",
                      message.sender === "bot"
                        ? "bg-gray-200 text-black dark:bg-[#2A2A2A] dark:text-white"
                        : "ml-auto bg-[#FFFABE] text-black"
                    )}
                  >
                    {message.text}
                  </div>
                ))}
              </div>
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3 border-t border-black/10 px-4 py-4 dark:border-white/10"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    isFlowComplete
                      ? "Görüşme tamamlandı"
                      : "Mesajınızı yazın..."
                  }
                  className="flex-1 rounded-2xl border border-black/10 bg-transparent px-4 py-3 text-sm text-black placeholder:text-black/40 focus:border-[#FFFABE] focus:outline-none dark:border-white/10 dark:text-white dark:placeholder:text-white/40"
                  disabled={isFlowComplete}
                />
                <button
                  type="submit"
                  className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#FFFABE] text-black transition hover:bg-[#f5ed93] disabled:opacity-50"
                  disabled={isFlowComplete}
                >
                  <Send className="size-5" />
                </button>
              </form>
            </div>
            <p className="mt-4 text-sm text-black/60 dark:text-white/60">
              {/* Chatın altında kısım */}
            </p>
          </div>

          {/* Video panel - Desktop'ta ayrı */}
          <div className="hidden lg:block w-full max-w-xl flex-1">
            <div className="rounded-[32px] border border-black/10 bg-gray-100 p-3 shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-black/30 dark:shadow-black/50">
              <div className="aspect-[4/5] min-h-[500px] w-full overflow-hidden rounded-3xl border border-black/5 bg-gray-200 dark:border-white/5 dark:bg-black">
                <video
                  ref={videoRefDesktop}
                  key={currentVideo}
                  src={currentVideo}
                  className="h-full w-full object-cover"
                  autoPlay={isVideoVisible}
                  muted={false}
                  loop={isPlayingIdle}
                  onEnded={handleVideoEnd}
                  playsInline
                />
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

