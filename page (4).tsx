import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { MessageCircle, Clock, AlertCircle, CheckCircle, Heart } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">ご予約・お問い合わせ</h1>
          <p className="text-lg text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed max-w-2xl mx-auto">
            ご予約・お問い合わせは、LINEにて承っております。お気軽にお声がけください。
          </p>
        </div>
      </section>

      {/* How to Book */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-[family-name:var(--font-noto-sans)] font-light text-center text-gray-800 mb-12">予約方法</h2>

          <div className="max-w-md mx-auto">
            <Card className="border-2 border-[#9ca89f] shadow-sm rounded-3xl">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <MessageCircle className="h-9 w-9 text-green-600" />
                </div>
                <CardTitle className="text-xl font-[family-name:var(--font-noto-sans)] font-light">LINE予約</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light text-center">24時間受付・返信も早い</p>
                <div className="space-y-2 text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                  <p className="font-semibold">送信内容：</p>
                  <ul className="space-y-1 text-xs">
                    <li>• お名前</li>
                    <li>• ご希望の施術メニュー</li>
                    <li>• 第1〜3希望日時</li>
                    <li>• 初回の方は簡単な肌の状態・お悩み</li>
                  </ul>
                </div>
                <Button asChild className="w-full bg-green-600 hover:bg-green-700 rounded-full">
                  <Link href="https://line.me/R/ti/p/@083zfbrl" target="_blank" rel="noopener noreferrer">LINE友だち追加</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Precautions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-center text-gray-800 mb-12">ご来店前の注意事項</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* ご来店前の注意事項 */}
            <Card className="border-[#e8e3db] shadow-sm rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                  <AlertCircle className="h-5 w-5 text-[#9ca89f]" />
                  <span>ご来店前の注意事項</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#9ca89f] rounded-full mt-2 flex-shrink-0"></div>
                    <span>施術当日は、肌に負担をかけるスクラブやピーリング製品の使用をお控えください</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#9ca89f] rounded-full mt-2 flex-shrink-0"></div>
                    <span>日焼け直後の施術はお受けできない場合があります</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#9ca89f] rounded-full mt-2 flex-shrink-0"></div>
                    <span>妊娠中・授乳中の方は事前にご相談ください</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#9ca89f] rounded-full mt-2 flex-shrink-0"></div>
                    <span>アレルギーや皮膚疾患をお持ちの方は、必ず事前にお知らせください</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#9ca89f] rounded-full mt-2 flex-shrink-0"></div>
                    <span>施術前後の飲酒はお控えください</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* 持ち物・服装 */}
            <Card className="border-[#e8e3db] shadow-sm rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                  <CheckCircle className="h-5 w-5 text-sage-600" />
                  <span>持ち物・服装</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">持ち物</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                      特にございませんが、コンタクトレンズをご使用の方は、ケースをお持ちいただくと安心です。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">服装</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                      リラックスできる服装でお越しください。お着替えもご用意しております。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">メイク</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                      施術前にクレンジングを行いますので、メイクをしたままお越しいただいて構いません。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-center text-gray-800 mb-12">営業時間・定休日</h2>

          <Card className="max-w-2xl mx-auto border-[#e8e3db] shadow-sm rounded-3xl">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                <Clock className="h-6 w-6 text-[#9ca89f]" />
                <span>営業時間</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div>
                <p className="text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800">10:00 〜 17:00</p>
                <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">（最終受付 16:00）</p>
              </div>
              <div className="border-t border-[#d4c5b0] pt-4">
                <p className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-2">定休日</p>
                <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">火曜日・土曜日</p>
              </div>
              <div className="bg-[#faf8f5] p-4 rounded-2xl">
                <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                  完全予約制のため、営業時間外でもご相談に応じます。お気軽にお問い合わせください。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-[#f5f1eb] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Heart className="h-9 w-9 text-[#9ca89f]" />
          </div>
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">
            あなたの美肌への第一歩を、一緒に始めませんか？
          </h2>
          <p className="text-gray-600 mb-8 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed max-w-2xl mx-auto">
            初回カウンセリングは無料です。お肌のお悩みや理想について、じっくりとお聞かせください。30年以上の経験を持つエステティシャンが、あなたに最適なケアプランをご提案いたします。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#9ca89f] hover:bg-[#8a9688] rounded-full shadow-sm">
              <Link href="https://line.me/R/ti/p/@083zfbrl" target="_blank" rel="noopener noreferrer">LINE予約</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#d4c5b0] text-gray-700 hover:bg-[#f5f1eb] bg-transparent rounded-full"
            >
              <Link href="/treatments">施術メニューを見る</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
