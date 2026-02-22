import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Train, Car, Clock } from "lucide-react"

export default function AccessPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">アクセス・所在地</h1>
          <p className="text-lg text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed max-w-2xl mx-auto">
            完全予約制のプライベートサロンです。詳細な住所は、ご予約確定後にご案内いたします。
          </p>
        </div>
      </section>

      {/* Access Information */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Location Details */}
            <div>
              <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-8">最寄り駅</h2>

              <div className="space-y-6">
                <Card className="border-[#e8e3db] shadow-sm rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                      <MapPin className="h-5 w-5 text-[#9ca89f]" />
                      <span>所在地</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                      東京都大田区
                      <br />
                      <span className="text-sm text-gray-500">（詳細な住所は、ご予約確定時にご案内いたします）</span>
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-[#e8e3db] shadow-sm rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                      <Train className="h-5 w-5 text-[#9ca89f]" />
                      <span>最寄り駅</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">池上線「雪が谷大塚駅」徒歩2分</p>
                    <p className="text-sm text-gray-500 mt-2 font-[family-name:var(--font-noto-sans)] font-light">
                      駅から住宅街を抜けた静かな立地にございます。
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-[#e8e3db] shadow-sm rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                      <Car className="h-5 w-5 text-[#9ca89f]" />
                      <span>駐車場</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">駐車場はございませんが、駐輪スペースをご用意しております</p>
                    <p className="text-sm text-gray-500 mt-2 font-[family-name:var(--font-noto-sans)] font-light">
                      お車でお越しの際は、近隣のコインパーキングをご利用ください。
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Directions */}
            <div>
              <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-8">道順について</h2>

              <div className="bg-gradient-to-br from-[#f5f1eb] to-[#e8e3db] rounded-3xl p-8 mb-8 shadow-sm">
                <h3 className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">アクセスについて</h3>
                <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4">
                  完全予約制のプライベートサロンのため、詳細な住所は安全上の理由により、ご予約確定後にお知らせしております。
                </p>
                <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  お車でお越しの際は、事前にお申し付けください。公共交通機関でのアクセスも良好で、最寄り駅から徒歩圏内の落ち着いた住宅街にサロンがございます。
                </p>
              </div>

              <div className="space-y-4">
                <Card className="border-[#e8e3db] shadow-sm rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 font-[family-name:var(--font-noto-sans)] font-light">
                      <Clock className="h-5 w-5 text-[#9ca89f]" />
                      <span>営業時間</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">10:00〜17:00（最終受付16:00）</p>
                    <p className="text-sm text-gray-500 mt-1 font-[family-name:var(--font-noto-sans)] font-light">定休日：火曜日・土曜日</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-8">周辺環境</h2>
          <div className="bg-gradient-to-br from-[#f5f1eb] to-[#e8e3db] rounded-3xl p-12 mb-8 shadow-sm">
            <MapPin className="h-16 w-16 text-[#9ca89f] mx-auto mb-4" />
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
              静かな住宅街の中にある、プライベート感溢れるサロンです。
              <br />
              詳細な地図は、ご予約確定後にお送りいたします。
            </p>
          </div>
          <p className="text-sm text-gray-500 font-[family-name:var(--font-noto-sans)] font-light">
            ※プライバシー保護のため、詳細な位置情報は予約確定後にご案内しております
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">ご予約・お問い合わせ</h2>
          <p className="text-gray-600 mb-8 leading-relaxed font-[family-name:var(--font-noto-sans)] font-light">
            アクセスについてご不明な点がございましたら、お気軽にお問い合わせください。初回の方には、詳しい道順もご案内いたします。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#9ca89f] hover:bg-[#a8b4a9] text-white">
              <Link href="/contact">ご予約・お問い合わせ</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#e8e3db] text-[#9ca89f] hover:bg-[#f5f1eb] bg-transparent"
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
