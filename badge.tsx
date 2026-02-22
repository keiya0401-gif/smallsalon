import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">プライバシーポリシー</h1>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#e8e3db] p-8 md:p-12 shadow-sm">
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-12">
              当サロンは、お客様の個人情報の重要性を認識し、個人情報の保護に関する法令を遵守するとともに、以下の方針に基づき適切な管理・保護に努めます。
            </p>

            {/* Section 1 */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">1. 個人情報の取得について</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4">
                当サロンでは、以下の目的のため、必要な範囲で個人情報を取得する場合があります。
              </p>
              <ul className="list-disc list-inside text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 space-y-1 pl-4">
                <li>ご予約・お問い合わせ</li>
                <li>カウンセリングおよび施術の提供</li>
                <li>サービス向上のための管理・分析</li>
              </ul>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                取得する個人情報には、氏名、電話番号、メールアドレス、年齢、肌状態、既往歴等が含まれる場合があります。
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">2. 個人情報の利用目的</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4">
                取得した個人情報は、以下の目的の範囲内で利用いたします。
              </p>
              <ul className="list-disc list-inside text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed space-y-1 pl-4">
                <li>ご予約管理および施術の実施</li>
                <li>カウンセリング内容・施術履歴の管理</li>
                <li>お問い合わせへの対応</li>
                <li>必要なご連絡</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">3. 個人情報の管理</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                当サロンは、個人情報の漏えい・紛失・改ざん・不正アクセス等を防止するため、適切な安全管理措置を講じ、個人情報を厳重に管理いたします。
              </p>
            </div>

            {/* Section 4 */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">4. 個人情報の第三者提供</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4">
                当サロンは、以下の場合を除き、個人情報を第三者に開示または提供することはありません。
              </p>
              <ul className="list-disc list-inside text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed space-y-1 pl-4">
                <li>ご本人の同意がある場合</li>
                <li>法令に基づき開示が求められた場合</li>
              </ul>
            </div>

            {/* Section 5 */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">5. 個人情報の開示・訂正・削除</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                ご本人から、自己の個人情報について開示・訂正・削除等のご希望があった場合には、ご本人確認のうえ、速やかに対応いたします。
              </p>
            </div>

            {/* Section 6 */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">6. 法令遵守と見直し</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                当サロンは、個人情報保護に関する法令を遵守し、本ポリシーの内容を必要に応じて見直し、改善に努めます。
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4">7. お問い合わせ</h2>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                個人情報の取り扱いに関するお問い合わせは、当サロンの
                <Link href="/contact" className="text-[#9ca89f] hover:underline">
                  お問い合わせフォーム
                </Link>
                よりご連絡ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
