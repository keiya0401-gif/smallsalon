import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Phone, CreditCard, Shield } from "lucide-react"

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">よくあるご質問</h1>
          <p className="text-lg text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed max-w-2xl mx-auto">
            よくいただくご質問をまとめました。その他ご不明な点がございましたら、お気軽にお問い合わせください。
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Booking & Cancellation */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f5f1eb] rounded-full flex items-center justify-center shadow-sm">
                <Phone className="h-6 w-6 text-[#9ca89f]" />
              </div>
              <h2 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800">予約・キャンセルについて</h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="booking-1" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  予約方法を教えてください
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  LINEにて承っております。初回の方は、カウンセリングのお時間も含めて約90分のお時間をいただいております。LINEでのご予約の場合は、お名前、ご希望の施術メニュー、第1〜3希望日時をお送りください。
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="booking-2" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  キャンセルはいつまで可能ですか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  前日の18時までにご連絡をお願いいたします。当日キャンセルの場合は、施術料金の50%をキャンセル料として頂戴いたします。体調不良などやむを得ない事情の場合は、個別にご相談させていただきます。
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="booking-3" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  予約の変更は可能ですか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  はい、可能です。お早めにご連絡いただければ、空きのある日時への変更を承ります。前日18時以降の変更については、キャンセル料が発生する場合がございますので、お早めのご連絡をお願いいたします。
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* About Treatments */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f5f1eb] rounded-full flex items-center justify-center shadow-sm">
                <Shield className="h-6 w-6 text-[#9ca89f]" />
              </div>
              <h2 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800">施術について</h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="treatment-1" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  施術に痛みはありますか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  チタニウムリフトは温かさを感じる程度で、痛みはほとんどありません。ダクトピールも刺激の少ない成分を使用しているため、敏感肌の方にも安心してお受けいただけます。痛みに敏感な方は、事前にお申し付けください。
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="treatment-2" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  ダウンタイムはありますか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  基本的にダウンタイムはございません。施術直後からメイクも可能です。ただし、ダクトピール後は一時的に軽い赤みが出る場合がありますが、通常1〜2時間で落ち着きます。施術後は紫外線対策を十分に行ってください。
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="treatment-3" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  どのくらいの頻度で通えばよいですか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  お肌の状態や目標により異なりますが、月1〜2回のペースをおすすめしています。初回カウンセリングでお肌の状態を詳しく拝見し、最適なプランをご提案いたします。継続的なケアにより、より効果を実感していただけます。
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Payment Options */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f5f1eb] rounded-full flex items-center justify-center shadow-sm">
                <CreditCard className="h-6 w-6 text-[#9ca89f]" />
              </div>
              <h2 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800">お支払い方法</h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="payment-1" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  支払い方法を教えてください
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  現金、またはクレジットカードのタッチ決済でのお支払いが可能です。
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Special Care Needs */}
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f5f1eb] rounded-full flex items-center justify-center shadow-sm">
                <Shield className="h-6 w-6 text-[#9ca89f]" />
              </div>
              <h2 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800">特別なケアが必要な方へ</h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="care-1" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  敏感肌でも施術を受けられますか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  はい、敏感肌の方にも安心してお受けいただけるよう、事前のパッチテストや肌状態の詳細なチェックを行います。使用する化粧品や機器の設定も、お肌の状態に合わせて調整いたします。ご不安な点は遠慮なくお申し付けください。
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="care-2" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  アトピー性皮膚炎がありますが大丈夫ですか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  症状の程度により判断いたします。事前に皮膚科医の許可を得ていただき、詳細なカウンセリングを行った上で施術の可否を決定いたします。お肌の状態によっては、施術をお断りする場合もございますが、安全を最優先に考えております。
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="care-3" className="border border-[#e8e3db] rounded-2xl px-6 shadow-sm">
                <AccordionTrigger className="text-left font-[family-name:var(--font-noto-sans)] font-light text-gray-800 hover:text-[#9ca89f]">
                  妊娠中・授乳中でも施術を受けられますか？
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                  妊娠中・授乳中の方は、安全性を考慮し、基本的に施術をお控えいただいております。産後、授乳が終了してからのご利用をおすすめいたします。詳細については、個別にご相談ください。
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">
            その他のご質問はお気軽にお問い合わせください
          </h2>
          <p className="text-gray-600 mb-8 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
            こちらに掲載されていないご質問や、個別のご相談がございましたら、LINEにてお気軽にお問い合わせください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#9ca89f] hover:bg-[#8a9688] rounded-full shadow-sm">
              <Link href="/contact">お問い合わせ</Link>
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
