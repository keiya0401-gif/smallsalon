import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Sparkles, Heart, Shield, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 min-h-[80vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-top bg-no-repeat"
          style={{
            backgroundImage: "url('/images/salon-overview.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-white/80" />
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="mb-8">
            <img
              src="/logo-with-text.png"
              alt="小さな美肌研究室 ロゴ"
              className="h-32 md:h-48 mx-auto object-contain"
            />
          </div>
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto font-light">
            あなたの肌に寄り添う、特別な時間をお届けします。小さな美肌研究室は、自宅の一室で営む完全予約制のプライベートサロンです。お一人おひとりのお肌と真摯に向き合い、結果と癒しの両立を目指しています。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#9ca89f] hover:bg-[#8a9688] shadow-sm rounded-full">
              <Link href="/contact">ご予約はこちら</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#d4c5b0] text-gray-700 hover:bg-[#f5f1eb] bg-white/90 shadow-sm rounded-full"
            >
              <Link href="/treatments">施術メニューを見る</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-light text-center text-gray-800 mb-6">
            小さな美肌研究室
          </h2>
          <p className="text-center text-gray-600 font-light text-lg mb-12">― 肌を育て、肌を立て直す ―</p>

          <div className="space-y-8 text-center">
            <div className="prose prose-lg mx-auto">
              <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-noto-sans)] font-normal">
                小さな美肌研究室は、
                <br />
                刺激の強い施術や一時的な変化を目的としたサロンではありません。
              </p>
              <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-noto-sans)] font-normal">
                年齢や生活の変化によってゆらぐ肌に対し、
                <br />
                今の肌に本当に必要なケアを見極め、
                <br />
                肌本来の力を育て、再び働ける状態へ整えていくことを大切にしています。
              </p>
            </div>

            <div className="border-t border-[#e8e3db] my-8 max-w-xs mx-auto"></div>

            <div className="prose prose-lg mx-auto">
              <h3 className="font-serif text-xl font-light text-gray-800 mb-4">肌育 × 肌再生という考え方</h3>
              <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-noto-sans)] font-normal">
                削りすぎない。
                <br />
                与えすぎない。
                <br />
                でも、効果から逃げない。
              </p>
              <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-noto-sans)] font-normal">
                肌の土台を整えながら、
                <br />
                年齢とともに低下した働きをやさしく立て直し、
                <br />
                無理のないペースで、確かな変化を積み重ねていきます。
              </p>
            </div>

            <div className="border-t border-[#e8e3db] my-8 max-w-xs mx-auto"></div>

            <div className="prose prose-lg mx-auto">
              <h3 className="font-serif text-xl font-light text-gray-800 mb-4">年齢を理由に、肌を諦めないために</h3>
              <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-noto-sans)] font-normal">
                今まで色々試してきたけれど、
                <br />
                思うような変化を感じられなかった方へ。
              </p>
              <p className="text-gray-700 leading-relaxed font-[family-name:var(--font-noto-sans)] font-normal">
                小さな美肌研究室は、
                <br />
                大人の肌と丁寧に向き合う、小さな研究室です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#f5f1eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Sparkles className="h-9 w-9 text-[#9ca89f]" />
              </div>
              <h3 className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-3 text-lg">最新技術</h3>
              <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">最新の美容機器を使用した効果的な施術</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#f5f1eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Heart className="h-9 w-9 text-[#9ca89f]" />
              </div>
              <h3 className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-3 text-lg">オーダーメイド</h3>
              <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">お一人おひとりに合わせた個別ケア</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#f5f1eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Shield className="h-9 w-9 text-[#9ca89f]" />
              </div>
              <h3 className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-3 text-lg">安心・安全</h3>
              <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">敏感肌の方にも優しい施術</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#f5f1eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Clock className="h-9 w-9 text-[#9ca89f]" />
              </div>
              <h3 className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-3 text-lg">完全予約制</h3>
              <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">プライベート空間でリラックス</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Treatments */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-light text-center text-gray-800 mb-12">メニュー</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="overflow-hidden border-[#e8e3db] shadow-sm rounded-3xl">
              <div className="relative w-full aspect-[2/1]">
                <img src="/images/skin-improvement-facial-before-after.jpg" alt="肌質改善フェイシャル Before/After" className="w-full h-full object-contain bg-[#faf8f5]" />
              </div>
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-light text-gray-800 mb-2">肌質改善フェイシャル</h3>
                <p className="text-sm text-gray-500 font-[family-name:var(--font-noto-sans)] font-light mb-4">（シミ・乾燥・赤み・ごわつき・角質ケア など）</p>
                <p className="text-gray-600 mb-6 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  LDM（高密度超音波）やプラズマ、低刺激ピーリングなどを組み合わせ、肌の土台から整えていくフェイシャルコース。肌環境を整えて、肌本来の働きを負担なく立て直します。
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-[#d4c5b0] text-gray-700 hover:bg-[#f5f1eb] bg-transparent rounded-full"
                >
                  <Link href="/treatments">詳しく見る</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-[#e8e3db] shadow-sm rounded-3xl">
              <div className="relative w-full aspect-[2/1]">
                <img src="/images/sagging-improvement-facial-before-after.jpg" alt="たるみ改善フェイシャル Before/After" className="w-full h-full object-contain bg-[#faf8f5]" />
              </div>
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-light text-gray-800 mb-2">たるみ改善フェイシャル</h3>
                <p className="text-sm text-gray-500 font-[family-name:var(--font-noto-sans)] font-light mb-4">（ほうれい線・目の下の弛み・フェイスラインなど）</p>
                <p className="text-gray-600 mb-6 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  独自の光エネルギーで深層にアプローチできるチタニウムリフティング。高密度超音波と小顔調整を組み合わせた、弛みに特化したフェイシャルコースです。
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-[#d4c5b0] text-gray-700 hover:bg-[#f5f1eb] bg-transparent rounded-full"
                >
                  <Link href="/treatments">詳しく見る</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Salon Interior Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-light text-center text-gray-800 mb-4">院内紹介</h2>
          <p className="text-center text-gray-600 font-[family-name:var(--font-noto-sans)] font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            完全個室のプライベート空間で、リラックスしてお過ごしいただけます。清潔で落ち着いた環境をご用意しております。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="overflow-hidden border-[#e8e3db] shadow-sm rounded-3xl">
              <img src="/images/salon-treatment-room.jpg" alt="施術室" className="w-full h-72 object-cover" />
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-light text-gray-800 mb-4">施術室</h3>
                <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  完全個室の施術室では、他のお客様を気にすることなく、ゆったりとお過ごしいただけます。最新の美容機器を完備し、清潔で快適な環境を維持しています。
                </p>
              </CardContent>
            </Card>
            <Card className="overflow-hidden border-[#e8e3db] shadow-sm rounded-3xl">
              <img src="/images/salon-vanity.jpg" alt="パウダースペース" className="w-full h-72 object-cover" />
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-light text-gray-800 mb-4">パウダースペース</h3>
                <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  施術後のお直しにご利用いただけるパウダースペースをご用意しております。ゆっくりとお支度を整えてからお帰りいただけます。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
